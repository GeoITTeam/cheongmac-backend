import { CounselTelDetailDto, CounselTelPreviewDto, UploadedResultDto } from '../dtos';
import { ReserveCounselPreviewDto, ReserveDetailDto, ReserveDetailWithCounselDto, ReservePreviewDto } from '../dtosOld';
import { CounselAnswerEntity, CounselAttachmentEntity, CounselEntity, CounselTelEntity } from '../entities';

const toAnswerPreview = (entity: CounselAnswerEntity): ReserveCounselPreviewDto => ({
  seq: entity.id,
  contents: entity.contents,
  adminName: '청맥병원',
  createdAt: entity.createdAt,
});

const toAttachmentPreview = (entity: CounselAttachmentEntity): UploadedResultDto => ({
  fileName: entity.attachmentFilename,
  blobUrl: `${entity.attachmentDomain}${entity.attachmentBlobname}`,
  fileSizeBytes: entity.fileSizeBytes,
});

export const toAttachmentsPreview = (entities: CounselAttachmentEntity[]): UploadedResultDto[] =>
  entities.map((e) => toAttachmentPreview(e));

export const toCounselDetail = (entity: CounselEntity): ReserveDetailDto => ({
  seq: entity.id,
  uid: entity.id.toString(),
  subject: entity.title,
  contents: entity.contents,
  userName: entity.userName,
  userTel: entity.userPhoneNumber,
  hits: entity.hits,
  isPublic: entity.passwordHash === '',
  // TODO: DTO 변수이름을 createdAt 으로 변경
  updatedAt: entity.createdAt,
  attachments: entity.attachments && entity.attachments.length > 0 ? toAttachmentsPreview(entity.attachments) : [],
});

export const toCounselDetailWithAnswer = (entity: CounselEntity): ReserveDetailWithCounselDto => ({
  seq: entity.id,
  uid: entity.id.toString(),
  subject: entity.title,
  contents: entity.contents,
  userName: entity.userName,
  userTel: entity.userPhoneNumber,
  hits: entity.hits,
  isPublic: entity.passwordHash === '',
  // TODO: DTO 변수이름을 createdAt 으로 변경
  updatedAt: entity.createdAt,
  attachments: entity.attachments && entity.attachments.length > 0 ? toAttachmentsPreview(entity.attachments) : [],
  hasCounsel: entity.hasAnswer === 1,
  counsel: entity.answers.length > 0 ? toAnswerPreview(entity.answers[0]) : undefined,
});

export const toCounselPreview = (entity: CounselEntity): ReservePreviewDto => ({
  seq: entity.id,
  uid: entity.id.toString(),
  subject: entity.title,
  userName: entity.userName,
  userTel: entity.userPhoneNumber,
  hits: entity.hits,
  isPublic: entity.passwordHash === '',
  hasComments: entity.hasAnswer === 1,
  // TODO: DTO 변수이름을 createdAt 으로 변경
  updatedAt: entity.createdAt,
});

export const toCounselsPreview = (entities: CounselEntity[]): ReservePreviewDto[] =>
  entities.map((e) => toCounselPreview(e));

export const toCounselTelDetail = (entity: CounselTelEntity): CounselTelDetailDto => ({
  id: entity.id,
  userName: entity.userName,
  userPhoneNumber: entity.userPhoneNumber,
  type: entity.type,
  charge: entity.charge,
  isDone: entity.isDone === 1,
  doneDate: entity.doneDate,
  createdAt: entity.createdAt,
});

export const toCounselTelPreview = (entity: CounselTelEntity): CounselTelPreviewDto => ({
  id: entity.id,
  userName: entity.userName,
  userPhoneNumber: entity.userPhoneNumber,
  type: entity.type,
  charge: entity.charge,
  isDone: entity.isDone === 1,
  doneDate: entity.doneDate,
  createdAt: entity.createdAt,
});

export const toCounselsTelPreview = (entities: CounselTelEntity[]): CounselTelPreviewDto[] =>
  entities.map((e) => toCounselTelPreview(e));
