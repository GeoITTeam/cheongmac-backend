import { VisitorEntity } from '@/entities';
import { VisitorDto } from '@/dtos/visitor.dtos';

export const toVisitorsByIp = (entities: VisitorEntity[]): VisitorDto[] => {
  const grouped = new Map<string, { entity: VisitorEntity; count: number }>();

  for (const e of entities) {
    const key = e.userIp;
    const current = grouped.get(key);

    switch (!!current) {
      case true: {
        const nextCount = current!.count + 1;
        const isNewer = new Date(e.updatedAt).getTime() > new Date(current!.entity.updatedAt).getTime();

        switch (isNewer) {
          case true:
            grouped.set(key, { entity: e, count: nextCount });
            break;
          default:
            grouped.set(key, { entity: current!.entity, count: nextCount });
            break;
        }
        break;
      }
      default:
        grouped.set(key, { entity: e, count: 1 });
        break;
    }
  }

  const result: VisitorDto[] = Array.from(grouped.values()).map(({ entity, count }) => ({
    id: entity.id,
    userIp: entity.userIp,
    keyword: entity.keyword,
    city: entity.city,
    dong: entity.dong,
    latitude: entity.latitude,
    longitude: entity.longitude,
    provider: entity.provider,
    platform: entity.platform,
    createdAt: String(entity.createdAt),
    updatedAt: String(entity.updatedAt),
    visitCount: count,
  }));

  result.sort((a, b) => {
    switch ((b.visitCount ?? 0) === (a.visitCount ?? 0)) {
      case true:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      default:
        return (b.visitCount ?? 0) - (a.visitCount ?? 0);
    }
  });

  return result;
};
