import { Injectable } from '@nestjs/common';
import { PowerService } from '../power/power.service';

@Injectable()
export class DiskService {
  constructor(private powerService: PowerService) {}

  getData(): void {
    console.log('Drawing power from the power supply...');
    this.powerService.supplyPower(20);

    console.log('Reading data from the disk...');
  }
}
