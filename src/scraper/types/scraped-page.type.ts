export interface ScrapedPage {
  url: string;
  title: string;
  text: string;
  links: string[];
  scrapedAt: Date;
}
