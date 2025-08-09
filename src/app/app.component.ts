import { Component, OnInit } from '@angular/core';
declare const Stimulsoft: any;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  private report: any;

  ngOnInit(): void {
    const data = {
      Products: [
        { Name: 'کالا 1', Qty: 2, Price: 150000 },
        { Name: 'کالا 2', Qty: 1, Price: 300000 },
        { Name: 'کالا 2', Qty: 1, Price: 300000 },
        { Name: 'کالا 2', Qty: 1, Price: 300000 },
        { Name: 'کالا 2', Qty: 1, Price: 300000 },
        { Name: 'کالا 2', Qty: 1, Price: 300000 },
      ],
    };

    this.report = new Stimulsoft.Report.StiReport();
    this.report.loadFile('r.mrt');

    this.report.dictionary.databases.clear();
    this.report.regData('Products', '', data.Products);
    this.report.dictionary.synchronize();

    const viewer = new Stimulsoft.Viewer.StiViewer(null, 'StiViewer', false);
    viewer.report = this.report;
    viewer.renderHtml('viewerContent');
  }

  downloadPdf(): void {
    const settings = new Stimulsoft.Export.StiPdfExportSettings();
    const service = new Stimulsoft.Export.StiPdfExportService();
    const stream = new Stimulsoft.System.IO.MemoryStream();

    service.exportTo(this.report, stream, settings);
    const blob = new Blob([stream.toArray()], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'report.pdf';
    a.click();

    URL.revokeObjectURL(url);
  }
}
