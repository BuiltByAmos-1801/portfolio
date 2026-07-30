import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-static';

const analyticsFilePath = path.join(process.cwd(), 'src/data/analytics.json');

function ensureAnalyticsFile() {
  if (!fs.existsSync(analyticsFilePath)) {
    const defaultData = { visitors: 3412, pageviews: { home: 12054, uses: 1248, changelog: 1845 } };
    fs.mkdirSync(path.dirname(analyticsFilePath), { recursive: true });
    fs.writeFileSync(analyticsFilePath, JSON.stringify(defaultData, null, 2));
  }
}

export async function POST(request: Request) {
  try {
    ensureAnalyticsFile();
    const body = await request.json();
    const page = body.page || 'home';

    const fileContent = fs.readFileSync(analyticsFilePath, 'utf-8');
    const data = JSON.parse(fileContent);

    // Increment visitors and page views
    data.visitors += 1;
    if (data.pageviews[page] !== undefined) {
      data.pageviews[page] += 1;
    } else {
      data.pageviews[page] = 1;
    }

    fs.writeFileSync(analyticsFilePath, JSON.stringify(data, null, 2));

    return NextResponse.json({ success: true, visitors: data.visitors, pageviews: data.pageviews });
  } catch (err) {
    return NextResponse.json({ success: false, visitors: 3415 }, { status: 500 });
  }
}

export async function GET() {
  try {
    ensureAnalyticsFile();
    const fileContent = fs.readFileSync(analyticsFilePath, 'utf-8');
    const data = JSON.parse(fileContent);
    return NextResponse.json({ visitors: data.visitors, pageviews: data.pageviews });
  } catch (err) {
    return NextResponse.json({ visitors: 3415 }, { status: 500 });
  }
}
