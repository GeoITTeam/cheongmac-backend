import { DataSource, Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { VisitorEntity } from '@/entities';
import { VisitorDto } from '@/dtos/visitor.dtos';

@Injectable()
export default class VisitorRepository {
  constructor(
    @InjectRepository(VisitorEntity, 'default')
    private readonly entityRepo: Repository<VisitorEntity>,
    private readonly dataSource: DataSource,
  ) {}

  public async findRankByIpAsync(params: {
    from: string;
    end: string;
    ip?: string;
    keyword?: string;
    page?: number;
  }): Promise<{ items: VisitorDto[]; totalItems: number }> {
    const limit = 10;

    const ipGiven = !!params.ip && params.ip.trim() !== '';
    const kwGiven = !!params.keyword && params.keyword.trim() !== '';
    let pageForQuery = 1;

    switch (true) {
      case ipGiven:
      case kwGiven:
        pageForQuery = 1;
        break;
      default: {
        const p = Number(params.page ?? 1);
        switch (Number.isFinite(p) && p > 0) {
          case true:
            pageForQuery = p;
            break;
          default:
            pageForQuery = 1;
            break;
        }
        break;
      }
    }

    const offset = (pageForQuery - 1) * limit;

    const baseSql = `
      WITH base AS (
        SELECT
          id,
          user_ip,
          keyword,
          city,
          dong,
          latitude,
          longitude,
          provider,
          platform,
          created_at,
          updated_at
        FROM \`logs_dbo\`.\`entrances_power\`
        WHERE created_at BETWEEN CONVERT_TZ(?, '+09:00', '+00:00')
                            AND CONVERT_TZ(?, '+09:00', '+00:00')
        /**IP_FILTER**/
        /**KW_FILTER**/
      ),
      latest AS (
        SELECT
          *,
          ROW_NUMBER() OVER (PARTITION BY user_ip ORDER BY updated_at DESC) AS rn
        FROM base
      ),
      totals AS (
        SELECT user_ip, COUNT(*) AS visitCount
        FROM base
        GROUP BY user_ip
      ),
      kw AS (
        SELECT
          o.user_ip,
          JSON_ARRAYAGG(o.obj) AS keywordStats
        FROM (
          SELECT
            k.user_ip,
            JSON_OBJECT('keyword', k.keyword, 'count', k.cnt) AS obj
          FROM (
            SELECT user_ip, keyword, COUNT(*) AS cnt
            FROM base
            GROUP BY user_ip, keyword
          ) k
          ORDER BY k.cnt DESC, k.keyword ASC
        ) o
        GROUP BY o.user_ip
      )
      SELECT
        l.id,
        l.user_ip   AS userIp,
        l.keyword,
        l.city,
        l.dong,
        l.latitude,
        l.longitude,
        l.provider,
        l.platform,
        l.created_at AS createdAt,
        l.updated_at AS updatedAt,
        t.visitCount,
        k.keywordStats
      FROM latest l
      JOIN totals t  ON t.user_ip = l.user_ip
      LEFT JOIN kw k ON k.user_ip = l.user_ip
      WHERE l.rn = 1
      ORDER BY t.visitCount DESC, l.updated_at DESC
      LIMIT ? OFFSET ?;
    `;

    const countSql = `
      WITH base AS (
        SELECT user_ip
        FROM \`logs_dbo\`.\`entrances_power\`
        WHERE created_at BETWEEN CONVERT_TZ(?, '+09:00', '+00:00')
                            AND CONVERT_TZ(?, '+09:00', '+00:00')
        /**IP_FILTER**/
        /**KW_FILTER**/
      )
      SELECT COUNT(*) AS total
      FROM (
        SELECT user_ip
        FROM base
        GROUP BY user_ip
      ) t;
    `;

    let dataSql = baseSql;
    let countSqlBuilt = countSql;
    const dataArgs: unknown[] = [`${params.from} 00:00:00`, `${params.end} 23:59:59`];
    const countArgs: unknown[] = [`${params.from} 00:00:00`, `${params.end} 23:59:59`];

    switch (true) {
      case ipGiven:
        dataSql = dataSql.replace('/**IP_FILTER**/', "AND user_ip LIKE CONCAT('%', ?, '%')");
        countSqlBuilt = countSqlBuilt.replace('/**IP_FILTER**/', "AND user_ip LIKE CONCAT('%', ?, '%')");
        dataArgs.push(params.ip);
        countArgs.push(params.ip);
        break;
      default:
        dataSql = dataSql.replace('/**IP_FILTER**/', '');
        countSqlBuilt = countSqlBuilt.replace('/**IP_FILTER**/', '');
        break;
    }

    switch (true) {
      case kwGiven:
        dataSql = dataSql.replace('/**KW_FILTER**/', "AND keyword LIKE CONCAT('%', ?, '%')");
        countSqlBuilt = countSqlBuilt.replace('/**KW_FILTER**/', "AND keyword LIKE CONCAT('%', ?, '%')");
        dataArgs.push(params.keyword);
        countArgs.push(params.keyword);
        break;
      default:
        dataSql = dataSql.replace('/**KW_FILTER**/', '');
        countSqlBuilt = countSqlBuilt.replace('/**KW_FILTER**/', '');
        break;
    }

    dataArgs.push(limit, offset);

    const rows = await this.dataSource.query(dataSql, dataArgs);
    const countRow = await this.dataSource.query(countSqlBuilt, countArgs);

    const totalItems = Number(countRow?.[0]?.total ?? 0);
    const totalPages = Math.max(1, Math.ceil(totalItems / limit));

    const extractDeviceInfoFromUA = (
      uaRaw: unknown,
    ): { type: 'mobile' | 'desktop' | 'tablet' | 'unknown'; model: string } => {
      const ua = String(uaRaw ?? '').trim();

      let type: 'mobile' | 'desktop' | 'tablet' | 'unknown' = 'unknown';
      let model = '';

      switch (true) {
        case /iPad/i.test(ua):
          type = 'tablet';
          break;
        case /Android/i.test(ua) && /Mobile/i.test(ua):
          type = 'mobile';
          break;
        case /Android/i.test(ua) && !/Mobile/i.test(ua):
          type = 'tablet';
          break;
        case /iPhone/i.test(ua):
          type = 'mobile';
          break;
        case /Mobile/i.test(ua):
          type = 'mobile';
          break;
        case /(Windows NT|Macintosh|X11)/i.test(ua):
          type = 'desktop';
          break;
        default:
          type = 'unknown';
          break;
      }

      switch (true) {
        case /;\s*([A-Za-z0-9\-_.]+)\s+Build\//.test(ua): {
          const m = ua.match(/;\s*([A-Za-z0-9\-_.]+)\s+Build\//);
          model = m?.[1] ?? '';
          break;
        }
        case /(SM-[A-Za-z0-9\\-_.]+)/i.test(ua): {
          const m = ua.match(/(SM-[A-Za-z0-9\-_.]+)/i);
          model = m?.[1] ?? '';
          break;
        }
        case /iPhone/i.test(ua):
          model = 'iPhone';
          break;
        case /iPad/i.test(ua):
          model = 'iPad';
          break;
        default:
          model = '';
          break;
      }

      return { type, model };
    };

    const items: VisitorDto[] = (rows as any[]).map((r) => {
      let keywordStats: Array<{ keyword: string; count: number }> = [];

      switch (true) {
        case r.keywordStats !== undefined && r.keywordStats !== null: {
          try {
            const parsed = typeof r.keywordStats === 'string' ? JSON.parse(r.keywordStats) : r.keywordStats;

            switch (Array.isArray(parsed)) {
              case true:
                keywordStats = parsed;
                break;
              default:
                keywordStats = [];
                break;
            }
          } catch {
            keywordStats = [];
          }
          break;
        }
        default:
          keywordStats = [];
          break;
      }

      let keywordForDisplay: string = r.keyword ?? '';

      switch (true) {
        case keywordStats.length > 0: {
          const combined = keywordStats.map((k) => `${k.keyword}(${Number(k.count)})`).join('\n');
          keywordForDisplay = combined;
          break;
        }
        default:
          break;
      }

      const uaInfo = extractDeviceInfoFromUA(r.platform);

      return {
        id: r.id,
        userIp: r.userIp,
        keyword: keywordForDisplay,
        city: r.city,
        dong: r.dong,
        latitude: r.latitude,
        longitude: r.longitude,
        provider: r.provider,
        platform: r.platform,
        createdAt: new Date(r.createdAt),
        updatedAt: new Date(r.updatedAt),
        visitCount: Number(r.visitCount),
        totalPages,
        keywordStats,
        platformDeviceType: uaInfo.type,
        platformDeviceModel: uaInfo.model,
      } as VisitorDto;
    });

    return { items, totalItems };
  }

  public async findHistoryByIpAsync(
    userIp: string,
    params?: { from?: string; end?: string },
  ): Promise<{ items: VisitorDto[]; totalItems: number }> {
    const ip = String(userIp ?? '').trim();
    const hasRange = params?.from?.trim() !== '' && params?.end?.trim() !== '';
    const fromAt = hasRange ? `${params!.from} 00:00:00` : '';
    const endAt = hasRange ? `${params!.end} 23:59:59` : '';

    switch (ip.length > 0) {
      case true:
        break;
      default:
        return { items: [], totalItems: 0 };
    }

    const rows = await this.entityRepo
      .createQueryBuilder('e')
      .select([
        'e.id AS id',
        'e.user_ip AS userIp',
        'e.keyword AS keyword',
        'e.city AS city',
        'e.dong AS dong',
        'e.latitude AS latitude',
        'e.longitude AS longitude',
        'e.provider AS provider',
        'e.platform AS platform',
        'e.created_at AS createdAt',
        'e.updated_at AS updatedAt',
      ])
      .where('e.user_ip = :ip', { ip })
      .andWhere(
        hasRange
          ? "e.created_at BETWEEN CONVERT_TZ(:from, '+09:00', '+00:00') AND CONVERT_TZ(:end, '+09:00', '+00:00')"
          : '1=1',
        hasRange ? { from: fromAt, end: endAt } : {},
      )
      .orderBy('e.created_at', 'DESC')
      .getRawMany();

    const extractDeviceInfoFromUA = (
      uaRaw: unknown,
    ): { type: 'mobile' | 'desktop' | 'tablet' | 'unknown'; model: string } => {
      const ua = String(uaRaw ?? '').trim();

      let type: 'mobile' | 'desktop' | 'tablet' | 'unknown' = 'unknown';
      let model = '';

      switch (true) {
        case /iPad/i.test(ua):
          type = 'tablet';
          break;
        case /Android/i.test(ua) && /Mobile/i.test(ua):
          type = 'mobile';
          break;
        case /Android/i.test(ua) && !/Mobile/i.test(ua):
          type = 'tablet';
          break;
        case /iPhone/i.test(ua):
          type = 'mobile';
          break;
        case /Mobile/i.test(ua):
          type = 'mobile';
          break;
        case /(Windows NT|Macintosh|X11)/i.test(ua):
          type = 'desktop';
          break;
        default:
          type = 'unknown';
          break;
      }

      switch (true) {
        case /;\s*([A-Za-z0-9\-_.]+)\s+Build\//.test(ua): {
          const m = ua.match(/;\s*([A-Za-z0-9\-_.]+)\s+Build\//);
          model = m?.[1] ?? '';
          break;
        }
        case /(SM-[A-Za-z0-9\\-_.]+)/i.test(ua): {
          const m = ua.match(/(SM-[A-Za-z0-9\-_.]+)/i);
          model = m?.[1] ?? '';
          break;
        }
        case /iPhone/i.test(ua):
          model = 'iPhone';
          break;
        case /iPad/i.test(ua):
          model = 'iPad';
          break;
        default:
          model = '';
          break;
      }

      return { type, model };
    };

    const items: VisitorDto[] = rows.map((r) => {
      const uaInfo = extractDeviceInfoFromUA(r.platform);

      return {
        id: r.id,
        userIp: r.userIp,
        keyword: r.keyword,
        city: r.city,
        dong: r.dong,
        latitude: r.latitude,
        longitude: r.longitude,
        provider: r.provider,
        platform: r.platform,
        createdAt: new Date(r.createdAt),
        updatedAt: new Date(r.updatedAt),
        visitCount: 1,
        totalPages: 1,
        keywordStats: [],
        platformDeviceType: uaInfo.type,
        platformDeviceModel: uaInfo.model,
      };
    });

    return { items, totalItems: items.length };
  }

  public async findHourlyIpCountsByKeywordAsync(params: {
    date: string; // YYYY-MM-DD (KST)
    keyword?: string; // 선택: 없으면 전체 키워드 포함
    device?: 'pc' | 'mobile' | 'tablet' | 'unknown';
  }): Promise<{
    items: Array<{
      hour: number;
      hourLabel: string;
      device: string;
      keyword: string;
      ipCounts: Array<{ ip: string; count: number }>;
    }>;
  }> {
    // KST 1일 범위
    const fromAt = `${params.date} 00:00:00`;
    const endAt = `${params.date} 23:59:59`;

    // UA → 디바이스 분류
    const extractDeviceInfoFromUA = (uaRaw: unknown): { type: 'mobile' | 'desktop' | 'tablet' | 'unknown' } => {
      const ua = String(uaRaw ?? '').trim();
      let type: 'mobile' | 'desktop' | 'tablet' | 'unknown' = 'unknown';

      switch (true) {
        case /iPad/i.test(ua):
          type = 'tablet';
          break;
        case /Android/i.test(ua) && /Mobile/i.test(ua):
          type = 'mobile';
          break;
        case /Android/i.test(ua) && !/Mobile/i.test(ua):
          type = 'tablet';
          break;
        case /iPhone/i.test(ua):
          type = 'mobile';
          break;
        case /Mobile/i.test(ua):
          type = 'mobile';
          break;
        case /(Windows NT|Macintosh|X11)/i.test(ua):
          type = 'desktop';
          break;
        default:
          type = 'unknown';
          break;
      }

      return { type };
    };

    // ✅ 키워드 컬럼을 함께 SELECT, 그룹핑은 (시간, 키워드, IP, 플랫폼)
    const sql = `
      SELECT
        HOUR(CONVERT_TZ(created_at, '+00:00', '+09:00')) AS hh,
        keyword AS kw,
        user_ip AS userIp,
        platform,
        COUNT(*) AS cnt
      FROM \`logs_dbo\`.\`entrances_power\`
      WHERE created_at BETWEEN CONVERT_TZ(?, '+09:00', '+00:00')
                          AND CONVERT_TZ(?, '+09:00', '+00:00')
      /**KW_FILTER**/
      GROUP BY hh, kw, user_ip, platform
      ORDER BY hh ASC, kw ASC, cnt DESC;
    `;

    let builtSql = sql;
    const args: unknown[] = [fromAt, endAt];

    switch (true) {
      case !!params.keyword && params.keyword.trim() !== '':
        builtSql = builtSql.replace('/**KW_FILTER**/', "AND keyword LIKE CONCAT('%', ?, '%')");
        args.push(params.keyword);
        break;
      default:
        builtSql = builtSql.replace('/**KW_FILTER**/', '');
        break;
    }

    const rows = await this.dataSource.query(builtSql, args);

    // (hour, device, keyword) → Map(ip → count)
    type Dev = 'pc' | 'mobile' | 'tablet' | 'unknown';
    const deviceMap = new Map<'desktop' | 'mobile' | 'tablet' | 'unknown', Dev>([
      ['desktop', 'pc'],
      ['mobile', 'mobile'],
      ['tablet', 'tablet'],
      ['unknown', 'unknown'],
    ]);

    const group = new Map<string, { hour: number; device: Dev; keyword: string; ipCounts: Map<string, number> }>();

    (rows as Array<{ hh: number; kw: string; userIp: string; platform: string; cnt: number }>).forEach((r) => {
      const devRaw = extractDeviceInfoFromUA(r.platform).type;
      const device = deviceMap.get(devRaw) ?? 'unknown';
      const keyword = String(r.kw ?? '').trim(); // DB의 keyword 그대로 사용
      const key = `${r.hh}-${device}-${keyword}`;

      switch (true) {
        case !group.has(key):
          group.set(key, { hour: Number(r.hh), device, keyword, ipCounts: new Map<string, number>() });
          break;
        default:
          break;
      }

      const bucket = group.get(key)!;
      const prev = bucket.ipCounts.get(r.userIp) ?? 0;
      bucket.ipCounts.set(r.userIp, prev + Number(r.cnt));
    });

    // 선택: device 필터
    const filtered = Array.from(group.values()).filter((g) => {
      switch (true) {
        case !!params.device:
          return g.device === params.device;
        default:
          return true;
      }
    });

    // 정렬: 시간 ASC → 키워드 ASC → 디바이스 우선순위(mobile → pc → tablet → unknown)
    const weight = (d: Dev) => {
      switch (d) {
        case 'mobile':
          return 0;
        case 'pc':
          return 1;
        case 'tablet':
          return 2;
        default:
          return 3;
      }
    };

    filtered.sort((a, b) => {
      const wa = weight(a.device);
      const wb = weight(b.device);

      switch (true) {
        case wa !== wb:
          return wa - wb;
        case a.hour !== b.hour:
          return a.hour - b.hour;
        default:
          return a.keyword.localeCompare(b.keyword);
      }
    });

    const items = filtered.map((g) => {
      const ipCounts = Array.from(g.ipCounts.entries())
        .map(([ip, count]) => ({ ip, count }))
        .sort((x, y) => {
          switch (true) {
            case x.count !== y.count:
              return y.count - x.count;
            default:
              return x.ip.localeCompare(y.ip);
          }
        });

      const hour = Number(g.hour);
      const hourLabel = `${String(hour).padStart(2, '0')}시~${String((hour + 1) % 24).padStart(2, '0')}시`;

      return {
        hour,
        hourLabel,
        device: g.device,
        keyword: g.keyword, // ← DB의 키워드 그대로 노출
        ipCounts,
      };
    });

    return { items };
  }

  public async findStatsAsync(params: { from: string; end: string }): Promise<{
    topKeywords: Array<{ keyword: string; count: number }>;
    topIps: Array<{ ip: string; count: number }>;
    topHours: Array<{ hour: number; hourLabel: string; count: number }>;
    topCities: Array<{ city: string; count: number }>;
    topRegions: Array<{ region: string; count: number }>;
  }> {
    const fromAt = `${params.from} 00:00:00`;
    const endAt = `${params.end} 23:59:59`;

    // TOP100 키워드
    const kwSql = `
      SELECT keyword AS keyword, COUNT(*) AS count
      FROM \`logs_dbo\`.\`entrances_power\`
      WHERE created_at BETWEEN CONVERT_TZ(?, '+09:00', '+00:00')
                          AND CONVERT_TZ(?, '+09:00', '+00:00')
      GROUP BY keyword
      ORDER BY count DESC, keyword ASC
      LIMIT 100;
    `;
    const kwRows = await this.dataSource.query(kwSql, [fromAt, endAt]);

    // TOP100 IP
    const ipSql = `
      SELECT user_ip AS ip, COUNT(*) AS count
      FROM \`logs_dbo\`.\`entrances_power\`
      WHERE created_at BETWEEN CONVERT_TZ(?, '+09:00', '+00:00')
                          AND CONVERT_TZ(?, '+09:00', '+00:00')
      GROUP BY user_ip
      ORDER BY count DESC, ip ASC
      LIMIT 100;
    `;
    const ipRows = await this.dataSource.query(ipSql, [fromAt, endAt]);

    // TOP100 시간대(1시간 단위, KST). 로그 건수 기준.
    const hourSql = `
      SELECT
        HOUR(CONVERT_TZ(created_at, '+00:00', '+09:00')) AS hour,
        COUNT(*) AS count
      FROM \`logs_dbo\`.\`entrances_power\`
      WHERE created_at BETWEEN CONVERT_TZ(?, '+09:00', '+00:00')
                          AND CONVERT_TZ(?, '+09:00', '+00:00')
      GROUP BY hour
      ORDER BY count DESC, hour ASC
      LIMIT 100;
    `;
    const hourRows = await this.dataSource.query(hourSql, [fromAt, endAt]);

    // ✅ TOP100 city 단위
    const citySql = `
      SELECT city AS city, COUNT(*) AS count
      FROM \`logs_dbo\`.\`entrances_power\`
      WHERE created_at BETWEEN CONVERT_TZ(?, '+09:00', '+00:00')
                          AND CONVERT_TZ(?, '+09:00', '+00:00')
      GROUP BY city
      ORDER BY count DESC, city ASC
      LIMIT 100;
    `;
    const cityRows = await this.dataSource.query(citySql, [fromAt, endAt]);

    // ✅ TOP100 지역 (city + ' ' + dong)
    const regionSql = `
      SELECT
        TRIM(CONCAT_WS(' ', city, dong)) AS region,
        COUNT(*) AS count
      FROM \`logs_dbo\`.\`entrances_power\`
      WHERE created_at BETWEEN CONVERT_TZ(?, '+09:00', '+00:00')
                          AND CONVERT_TZ(?, '+09:00', '+00:00')
      GROUP BY region
      ORDER BY count DESC, region ASC
      LIMIT 100;
    `;
    const regionRows = await this.dataSource.query(regionSql, [fromAt, endAt]);

    const topKeywords = (kwRows as Array<{ keyword: string; count: number }>).map((r) => ({
      keyword: String(r.keyword ?? ''),
      count: Number(r.count ?? 0),
    }));

    const topIps = (ipRows as Array<{ ip: string; count: number }>).map((r) => ({
      ip: String(r.ip ?? ''),
      count: Number(r.count ?? 0),
    }));

    const topHours = (hourRows as Array<{ hour: number; count: number }>).map((r) => {
      const h = Number(r.hour ?? 0);
      const next = (h + 1) % 24;
      const hourLabel = `${String(h).padStart(2, '0')}시~${String(next).padStart(2, '0')}시`;
      return { hour: h, hourLabel, count: Number(r.count ?? 0) };
    });

    const topCities = (cityRows as Array<{ city: string; count: number }>).map((r) => ({
      city: String(r.city ?? '').trim(),
      count: Number(r.count ?? 0),
    }));

    const topRegions = (regionRows as Array<{ region: string; count: number }>).map((r) => ({
      region: String(r.region ?? '').trim(),
      count: Number(r.count ?? 0),
    }));

    return { topKeywords, topIps, topHours, topCities, topRegions };
  }

  public async findHistoryByKeywordExactAsync(params: {
    keyword: string;
    sort?: 'asc' | 'desc';
    page?: number;
  }): Promise<{ items: VisitorDto[]; totalItems: number }> {
    const keyword = String(params.keyword ?? '').trim();

    switch (true) {
      case keyword.length > 0:
        break;
      default:
        return { items: [], totalItems: 0 };
    }

    const sort = (() => {
      switch (params.sort) {
        case 'asc':
          return 'ASC';
        default:
          return 'DESC';
      }
    })();

    const limit = 10;
    const p = Number(params.page ?? 1);
    const pageForQuery = Number.isFinite(p) && p > 0 ? p : 1;
    const offset = (pageForQuery - 1) * limit;

    // count
    const totalItems = await this.entityRepo
      .createQueryBuilder('e')
      .where('e.keyword LIKE :keyword', { keyword: `%${keyword}%` })
      .getCount();

    const totalPages = Math.max(1, Math.ceil(totalItems / limit));

    // data
    const rows = await this.entityRepo
      .createQueryBuilder('e')
      .select([
        'e.id AS id',
        'e.user_ip AS userIp',
        'e.keyword AS keyword',
        'e.city AS city',
        'e.dong AS dong',
        'e.latitude AS latitude',
        'e.longitude AS longitude',
        'e.provider AS provider',
        'e.platform AS platform',
        'e.created_at AS createdAt',
        'e.updated_at AS updatedAt',
      ])
      .where('e.keyword LIKE :keyword', { keyword: `%${keyword}%` }) // 부분 일치: LIKE
      .orderBy('e.created_at', sort as 'ASC' | 'DESC')
      .limit(limit)
      .offset(offset)
      .getRawMany();

    const extractDeviceInfoFromUA = (
      uaRaw: unknown,
    ): { type: 'mobile' | 'desktop' | 'tablet' | 'unknown'; model: string } => {
      const ua = String(uaRaw ?? '').trim();

      let type: 'mobile' | 'desktop' | 'tablet' | 'unknown' = 'unknown';
      let model = '';

      switch (true) {
        case /iPad/i.test(ua):
          type = 'tablet';
          break;
        case /Android/i.test(ua) && /Mobile/i.test(ua):
          type = 'mobile';
          break;
        case /Android/i.test(ua) && !/Mobile/i.test(ua):
          type = 'tablet';
          break;
        case /iPhone/i.test(ua):
          type = 'mobile';
          break;
        case /Mobile/i.test(ua):
          type = 'mobile';
          break;
        case /(Windows NT|Macintosh|X11)/i.test(ua):
          type = 'desktop';
          break;
        default:
          type = 'unknown';
          break;
      }

      switch (true) {
        case /;\s*([A-Za-z0-9\-_.]+)\s+Build\//.test(ua): {
          const m = ua.match(/;\s*([A-Za-z0-9\-_.]+)\s+Build\//);
          model = m?.[1] ?? '';
          break;
        }
        case /(SM-[A-Za-z0-9\\-_.]+)/i.test(ua): {
          const m = ua.match(/(SM-[A-Za-z0-9\-_.]+)/i);
          model = m?.[1] ?? '';
          break;
        }
        case /iPhone/i.test(ua):
          model = 'iPhone';
          break;
        case /iPad/i.test(ua):
          model = 'iPad';
          break;
        default:
          model = '';
          break;
      }

      return { type, model };
    };

    const items: VisitorDto[] = rows.map((r) => {
      const uaInfo = extractDeviceInfoFromUA(r.platform);
      return {
        id: r.id,
        userIp: r.userIp,
        keyword: r.keyword, // 그대로(가공 없음)
        city: r.city,
        dong: r.dong,
        latitude: r.latitude,
        longitude: r.longitude,
        provider: r.provider,
        platform: r.platform,
        createdAt: new Date(r.createdAt),
        updatedAt: new Date(r.updatedAt),
        visitCount: 1,
        totalPages, // ✅ rankByIp와 동일한 방식(첫 아이템에서 읽음)
        keywordStats: [], // 본 API는 IP 누적 통계 제공 X
        platformDeviceType: uaInfo.type,
        platformDeviceModel: uaInfo.model,
      };
    });

    return { items, totalItems };
  }

  public async findStatsByKeywordMonthlyAsync(params: { from: string; end: string }): Promise<{
    items: Array<{
      month: string;
      keywords: Array<{ keyword: string; count: number }>;
    }>;
  }> {
    const normalizeMonth = (v: string): string => {
      const s = String(v ?? '').trim();
      return s.slice(0, 7);
    };

    const fromMonth = normalizeMonth(params.from);
    const endMonth = normalizeMonth(params.end);

    const fromAt = `${fromMonth}-01 00:00:00`;

    const calcNextMonthFirst = (ym: string): string => {
      const y = Number(ym.slice(0, 4));
      const m = Number(ym.slice(5, 7));

      let ny = y;
      let nm = m + 1;

      switch (true) {
        case nm === 13:
          ny = y + 1;
          nm = 1;
          break;
        default:
          break;
      }

      return `${String(ny).padStart(4, '0')}-${String(nm).padStart(2, '0')}-01 00:00:00`;
    };

    const endExclusiveAt = calcNextMonthFirst(endMonth);

    const sql = `
    WITH base AS (
      SELECT keyword
      FROM \`logs_dbo\`.\`entrances_power\`
      WHERE created_at >= CONVERT_TZ(?, '+09:00', '+00:00')
        AND created_at <  CONVERT_TZ(?, '+09:00', '+00:00')
    ),
    agg AS (
      SELECT
        keyword,
        COUNT(*) AS cnt
      FROM base
      GROUP BY keyword
    ),
    ranked AS (
      SELECT
        keyword,
        cnt,
        ROW_NUMBER() OVER (ORDER BY cnt DESC, keyword ASC) AS rn
      FROM agg
    )
    SELECT JSON_ARRAYAGG(JSON_OBJECT('keyword', t.keyword, 'count', t.cnt)) AS keywords
    FROM (
      SELECT keyword, cnt
      FROM ranked
      ORDER BY cnt DESC, keyword ASC
    ) t;
  `;

    const rows = await this.dataSource.query(sql, [fromAt, endExclusiveAt]);

    let keywords: Array<{ keyword: string; count: number }> = [];

    const raw = rows?.[0]?.keywords;

    switch (true) {
      case raw !== undefined && raw !== null: {
        try {
          const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;

          switch (Array.isArray(parsed)) {
            case true:
              keywords = parsed.map((x: any) => ({
                keyword: String(x?.keyword ?? ''),
                count: Number(x?.count ?? 0),
              }));
              break;
            default:
              keywords = [];
              break;
          }
        } catch {
          keywords = [];
        }
        break;
      }
      default:
        keywords = [];
        break;
    }

    return {
      items: [
        {
          month: 'TOTAL',
          keywords,
        },
      ],
    };
  }
}
