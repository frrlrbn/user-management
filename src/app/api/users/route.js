import { query } from '@/lib/db';
import { NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';

// GET - Fetch all users
export async function GET() {
  try {
    const result = await query('SELECT * FROM users ORDER BY created_at DESC');
    return NextResponse.json({ 
      success: true, 
      data: result.rows 
    });
  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to fetch users',
      error: error.message 
    }, { status: 500 });
  }
}

// POST - Create new user with optional file upload
export async function POST(request) {
  try {
    const formData = await request.formData();
    const name = formData.get('name');
    const email = formData.get('email');
    const profilePhoto = formData.get('profilePhoto');

    if (!name || !email) {
      return NextResponse.json({ 
        success: false, 
        message: 'Name and email are required' 
      }, { status: 400 });
    }

    let photoPath = null;

    // Handle file upload if provided
    if (profilePhoto && profilePhoto.size > 0) {
      const bytes = await profilePhoto.arrayBuffer();
      const buffer = Buffer.from(bytes);

      // Create uploads directory if it doesn't exist
      const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
      if (!existsSync(uploadsDir)) {
        await mkdir(uploadsDir, { recursive: true });
      }

      // Generate unique filename
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      const ext = path.extname(profilePhoto.name);
      const filename = `profile-${uniqueSuffix}${ext}`;
      const filepath = path.join(uploadsDir, filename);

      // Save file
      await writeFile(filepath, buffer);
      photoPath = `/uploads/${filename}`;
    }

    // Insert user into database
    const result = await query(
      'INSERT INTO users (name, email, profile_photo) VALUES ($1, $2, $3) RETURNING *',
      [name, email, photoPath]
    );

    return NextResponse.json({ 
      success: true, 
      message: 'User created successfully',
      data: result.rows[0] 
    }, { status: 201 });

  } catch (error) {
    if (error.code === '23505') { // Unique violation
      return NextResponse.json({ 
        success: false, 
        message: 'Email already exists' 
      }, { status: 409 });
    }
    
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to create user',
      error: error.message 
    }, { status: 500 });
  }
}

// PUT - Update user by ID
export async function PUT(request) {
  try {
    const formData = await request.formData();
    const id = formData.get('id');
    const name = formData.get('name');
    const email = formData.get('email');
    const profilePhoto = formData.get('profilePhoto');

    if (!id) {
      return NextResponse.json({ 
        success: false, 
        message: 'User ID is required' 
      }, { status: 400 });
    }

    if (!name || !email) {
      return NextResponse.json({ 
        success: false, 
        message: 'Name and email are required' 
      }, { status: 400 });
    }

    // Check if user exists
    const existingUser = await query('SELECT * FROM users WHERE id = $1', [id]);
    if (existingUser.rows.length === 0) {
      return NextResponse.json({ 
        success: false, 
        message: 'User not found' 
      }, { status: 404 });
    }

    let photoPath = existingUser.rows[0].profile_photo; // Keep existing photo by default

    // Handle file upload if new photo provided
    if (profilePhoto && profilePhoto.size > 0) {
      const bytes = await profilePhoto.arrayBuffer();
      const buffer = Buffer.from(bytes);

      // Create uploads directory if it doesn't exist
      const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
      if (!existsSync(uploadsDir)) {
        await mkdir(uploadsDir, { recursive: true });
      }

      // Generate unique filename
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      const ext = path.extname(profilePhoto.name);
      const filename = `profile-${uniqueSuffix}${ext}`;
      const filepath = path.join(uploadsDir, filename);

      // Save file
      await writeFile(filepath, buffer);
      photoPath = `/uploads/${filename}`;

      // Optional: Delete old photo file (implementation can be added)
    }

    // Update user in database
    const result = await query(
      'UPDATE users SET name = $1, email = $2, profile_photo = $3, updated_at = CURRENT_TIMESTAMP WHERE id = $4 RETURNING *',
      [name, email, photoPath, id]
    );

    return NextResponse.json({ 
      success: true, 
      message: 'User updated successfully',
      data: result.rows[0] 
    });

  } catch (error) {
    if (error.code === '23505') { // Unique violation
      return NextResponse.json({ 
        success: false, 
        message: 'Email already exists' 
      }, { status: 409 });
    }
    
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to update user',
      error: error.message 
    }, { status: 500 });
  }
}

// DELETE - Delete user by ID
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ 
        success: false, 
        message: 'User ID is required' 
      }, { status: 400 });
    }

    const result = await query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return NextResponse.json({ 
        success: false, 
        message: 'User not found' 
      }, { status: 404 });
    }

    return NextResponse.json({ 
      success: true, 
      message: 'User deleted successfully',
      data: result.rows[0] 
    });

  } catch (error) {
    return NextResponse.json({ 
      success: false, 
      message: 'Failed to delete user',
      error: error.message 
    }, { status: 500 });
  }
}
