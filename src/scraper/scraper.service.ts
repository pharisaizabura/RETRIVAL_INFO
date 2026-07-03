import { Injectable } from '@nestjs/common';
import { ScrapeUrlDto } from './dto/scrape-url.dto';
import type { ScrapedPage } from './types/scraped-page.type';

@Injectable()
export class ScraperService {
  scrapeUrl(scrapeUrlDto: ScrapeUrlDto): ScrapedPage {
    return {
      url: scrapeUrlDto.url,
      title: '',
      text: '',
      links: [],
      scrapedAt: new Date(),
    };
  }
}
