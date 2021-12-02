import { IsPhoneNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CheckVerificationHPInput {
  @ApiProperty({ type: String })
  @IsPhoneNumber('KR')
  toHP: string;

  @ApiProperty({ type: String, maxLength: 6 })
  code: string;
}

export class SendVerificationHPInput {
  @ApiProperty({ type: String })
  @IsPhoneNumber('KR')
  toHP: string;
}
