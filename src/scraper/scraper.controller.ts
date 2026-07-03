import { Body, Controller, Post } from '@nestjs/common';
import { ScrapeUrlDto } from './dto/scrape-url.dto';
import { ScraperService } from './scraper.service';
import type { ScrapedPage } from './types/scraped-page.type';

@Controller('scraper')
export class ScraperController {
  constructor(private readonly scraperService: ScraperService) {}

  @Post('url')
  scrapeUrl(@Body() scrapeUrlDto: ScrapeUrlDto): ScrapedPage {
    return this.scraperService.scrapeUrl(scrapeUrlDto);
  }
}
