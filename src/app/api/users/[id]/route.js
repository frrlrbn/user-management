import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

// GET - Fetch single user by ID
export async function GET(request, { params }) {
  try {
    const id = params.id;

    const result = await query('SELECT * FROM users WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return NextResponse.json({ 
        success: false, 
        message: 'User not found' 
      }, { status: 404 });
    }

    return NextResponse.json({ 
      success: true, 
      data: result.rows[0] 
    });

  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to fetch user',
      error: error.message 
    }, { status: 500 });
  }
}
