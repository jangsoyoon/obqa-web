import { NextResponse } from 'next/server';

export async function GET() {
  console.log('BASE_API_URL:', process.env.API_URL);

  try {
    const res = await fetch(`${process.env.API_URL}/api/hello`);
    
    // 먼저 text로 읽기
    const text = await res.text();

    // JSON이면 파싱, 아니면 그냥 메시지로 감싸기
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Fetch error:', error);
    return NextResponse.json({ message: 'Failed to fetch external API' }, { status: 500 });
  }
}
