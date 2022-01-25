import { UploadedResultDto } from '../dtos';
import { UploadedBlobResult } from '../shared/services';

export const toUploadedResult = (entity: UploadedBlobResult): UploadedResultDto => ({
  fileName: entity.fileName,
  blobUrl: entity.blobUrl,
  fileSizeBytes: entity.fileSizeBytes,
});

export const toUploadedResults = (entities: UploadedBlobResult[]): UploadedResultDto[] =>
  entities.map((e) => toUploadedResult(e));
