import { ApiProperty } from '@nestjs/swagger';

export class BaseDto {
  @ApiProperty({ type: String })
  firstField: string;

  @ApiProperty({
    type: String,
    format: 'UUID',
    example: '1e25336a-92b2-47d0-870e-18962aceeddd',
    required: false,
  })
  uuid?: string;

  @ApiProperty({ type: Number, required: false })
  secondField?: number;

  constructor(data: BaseDtoFields) {
    this.firstField = data.firstField;
    this.uuid = data.uuid;
    this.secondField = data.secondField;
  }
}

interface BaseDtoFields {
  firstField: string;
  uuid?: string;
  secondField?: number;
}
