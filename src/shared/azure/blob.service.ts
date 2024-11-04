import DayJS from 'dayjs';
import {Injectable, Logger, NotFoundException} from '@nestjs/common';
import {BlobServiceClient} from '@azure/storage-blob';
import {MultipartFile} from '@fastify/multipart';

export interface UploadedBlobResult {
  fileName: string;
  blobUrl: string;
  fileSizeBytes: number;
}

@Injectable()
export class BlobService {
  private readonly blobClient: BlobServiceClient | undefined;

  constructor() {
    if (!process.env.AZURE_BLOB_CONNECTION_STRING) {
      throw new NotFoundException('BlobService: Blob Connection String no found');
    }

    this.blobClient = BlobServiceClient.fromConnectionString(process.env.AZURE_BLOB_CONNECTION_STRING);
  }

  async deleteBlobAsync(containerName: string, blobName: string): Promise<void> {
    if (!this.blobClient) {
      return;
    }

    try {
      const containerClient = this.blobClient.getContainerClient(containerName);
      const blockBlobClient = containerClient.getBlockBlobClient(blobName);

      await blockBlobClient.deleteIfExists();
    } catch (error) {
      if (error instanceof Error) {
        Logger.error(`BlobService.deleteBlobAsync: ${error.toString()}`);
      }
    }
  }

  async deleteBlobsAsync(containerName: string, blobNames: string[]): Promise<void> {
    if (!this.blobClient) {
      return;
    }

    try {
      const containerClient = this.blobClient.getContainerClient(containerName);

      blobNames.forEach(async (blobName) => {
        const blockBlobClient = containerClient.getBlockBlobClient(blobName);

        await blockBlobClient.deleteIfExists();
      });
    } catch (error) {
      if (error instanceof Error) {
        Logger.error(`BlobService.deleteBlobAsync: ${error.toString()}`);
      }
    }
  }

  async uploadBlobAsync(containerName: string, file: MultipartFile): Promise<UploadedBlobResult | undefined> {
    if (!this.blobClient) {
      return undefined;
    }

    try {
      const mpBuffer = await file.toBuffer();
      const containerClient = this.blobClient.getContainerClient(containerName);
      const blockBlobClient = containerClient.getBlockBlobClient(`${DayJS(new Date()).valueOf()}_${file.filename}`);

      const fileBuffer = this.toArrayBuffer(mpBuffer);

      const uploaded = await blockBlobClient.upload(fileBuffer, Buffer.byteLength(fileBuffer));
      if (uploaded.errorCode) {
        return undefined;
      }

      return {
        fileName: file.filename,
        blobUrl: blockBlobClient.url.replace(process.env.BLOB_BASE_URL!, process.env.CDN_BASE_URL!),
        fileSizeBytes: (await blockBlobClient.getProperties()).contentLength!,
      };
    } catch (error) {
      if (error instanceof Error) {
        Logger.error(`BlobService.uploadBlobAsync: ${error.toString()}`);
      }
    }

    return undefined;
  }

  async uploadBlobsAsync(
    containerName: string,
    files: AsyncIterableIterator<MultipartFile>,
  ): Promise<UploadedBlobResult[] | undefined> {
    if (!this.blobClient) {
      return undefined;
    }

    try {
      const urlList: UploadedBlobResult[] = [];
      for await (const file of files) {
        const mpBuffer = await file.toBuffer();
        const containerClient = this.blobClient.getContainerClient(containerName);
        const blockBlobClient = containerClient.getBlockBlobClient(`${DayJS(new Date()).valueOf()}_${file.filename}`);

        const fileBuffer = this.toArrayBuffer(mpBuffer);

        const uploaded = await blockBlobClient.upload(fileBuffer, Buffer.byteLength(fileBuffer));
        if (uploaded.errorCode) {
          return undefined;
        }

        urlList.push({
          fileName: file.filename,
          blobUrl: blockBlobClient.url,
          fileSizeBytes: (await blockBlobClient.getProperties()).contentLength!,
        });
      }

      return urlList;
    } catch (error) {
      if (error instanceof Error) {
        Logger.error(`BlobService.uploadBlobsAsync: ${error.toString()}`);
      }
    }

    return undefined;
  }

  async createContainerAsync(containerName: string): Promise<boolean> {
    if (!this.blobClient) {
      return false;
    }

    try {
      const containerClient = this.blobClient.getContainerClient(containerName);
      await containerClient.createIfNotExists();

      return true;
    } catch (error) {
      if (error instanceof Error) {
        Logger.error(`BlobService.createContainerAsync: ${error.toString()}`);
      }
    }

    return false;
  }

  async downloadBlobStreamingAsync(containerName: string, blobName: string): Promise<any> {
    if (!this.blobClient) {
      return undefined;
    }

    const containerClient = this.blobClient.getContainerClient(containerName);
    const blockBlobClient = containerClient.getBlockBlobClient(blobName);

    const downloadBlockBlobResponse = await blockBlobClient.download();
    return {
      stream: downloadBlockBlobResponse.readableStreamBody,
      length: (await blockBlobClient.getProperties()).contentLength,
    };
  }

  private toArrayBuffer(buf: Buffer): ArrayBuffer {
    const ab = new ArrayBuffer(buf.length);
    const view = new Uint8Array(ab);
    for (let i = 0; i < buf.length; i++) {
      view[i] = buf[i];
    }

    return ab;
  }
}
