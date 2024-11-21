import { Column, Entity } from 'typeorm';
import BaseEntity from '@/entities/base.entity';

@Entity('home_questions')
export class HomeQuestionEntity extends BaseEntity {
  @Column({ name: 'order_by', type: 'int', nullable: false })
  order: number;

  @Column({ name: 'link', type: 'varchar', nullable: false })
  link: string;

  @Column({ name: 'icon_url', type: 'varchar', nullable: false })
  iconUrl: string;

  @Column({ name: 'title_ko', type: 'longtext', nullable: false })
  titleKO: string;

  @Column({ name: 'title_en', type: 'longtext', nullable: false })
  titleEN: string;

  @Column({ name: 'title_jp', type: 'longtext', nullable: false })
  titleJP: string;

  constructor(order: number, link: string, iconUrl: string, titleKO: string, titleEN: string, titleJP: string) {
    super();
    this.order = order;
    this.link = link;
    this.iconUrl = iconUrl;
    this.titleKO = titleKO;
    this.titleEN = titleEN;
    this.titleJP = titleJP;
  }

  updateInfo(order: number, link: string, iconUrl: string, titleKO: string, titleEN: string, titleJP: string) {
    this.order = order;
    this.link = link;
    this.iconUrl = iconUrl;
    this.titleKO = titleKO;
    this.titleEN = titleEN;
    this.titleJP = titleJP;
  }
}
