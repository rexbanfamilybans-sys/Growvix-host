import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import mysql from 'mysql2/promise';
import multer from 'multer';
import fs from 'fs-extra';
import cors from 'cors';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const UPLOADS_DIR = path.join(__dirname, 'uploads');

// Ensure uploads directory exists
await fs.ensureDir(UPLOADS_DIR);

// Database configuration
const dbConfig = {
  host: process.env.DB_HOST || '51.195.40.96',
  user: process.env.DB_USER || 'primekha_growvix',
  password: process.env.DB_PASS || ']3hpSDijXE+=6Jm{',
  database: process.env.DB_NAME || 'primekha_growvix',
  ssl: {
    rejectUnauthorized: false
  }
};

let pool: mysql.Pool;

async function initDb(retries = 5) {
  while (retries > 0) {
    try {
      pool = mysql.createPool(dbConfig);
      // Test connection
      const connection = await pool.getConnection();
      console.log('Connected to remote MySQL database');
      connection.release();

      // Create files table if it doesn't exist
      await pool.execute(`
        CREATE TABLE IF NOT EXISTS files (
          id INT AUTO_INCREMENT PRIMARY KEY,
          filename VARCHAR(255) NOT NULL,
          original_name VARCHAR(255) NOT NULL,
          mime_type VARCHAR(100) NOT NULL,
          size BIGINT NOT NULL,
          upload_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          url TEXT NOT NULL
        )
      `);
      return;
    } catch (error) {
      console.error(`Database connection failed. Retries left: ${retries - 1}`, error);
      retries -= 1;
      if (retries === 0) throw error;
      await new Promise(resolve => setTimeout(resolve, 5000)); // Wait 5s before retry
    }
  }
}

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 500 * 1024 * 1024 } // 500MB limit
});

async function startServer() {
  await initDb();
  
  const app = express();
  app.use(cors());
  app.use(express.json());

  // API Routes
  app.post('/api/upload', upload.single('file'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
      }

      const { filename, originalname, mimetype, size } = req.file;
      const fileUrl = `/uploads/${filename}`;

      const [result] = await pool.execute(
        'INSERT INTO files (filename, original_name, mime_type, size, url) VALUES (?, ?, ?, ?, ?)',
        [filename, originalname, mimetype, size, fileUrl]
      );

      res.json({ 
        id: (result as any).insertId,
        filename,
        original_name: originalname,
        mime_type: mimetype,
        size,
        url: fileUrl
      });
    } catch (error) {
      console.error('Upload error:', error);
      res.status(500).json({ error: 'Failed to save file metadata' });
    }
  });

  app.get('/api/files', async (req, res) => {
    try {
      const [rows] = await pool.execute('SELECT * FROM files ORDER BY upload_date DESC');
      res.json(rows);
    } catch (error) {
      console.error('Fetch error:', error);
      res.status(500).json({ error: 'Failed to fetch files' });
    }
  });

  app.delete('/api/files/:id', async (req, res) => {
    try {
      const [rows] = await pool.execute('SELECT filename FROM files WHERE id = ?', [req.params.id]);
      const file = (rows as any)[0];
      
      if (file) {
        const filePath = path.join(UPLOADS_DIR, file.filename);
        if (await fs.pathExists(filePath)) {
          await fs.remove(filePath);
        }
        await pool.execute('DELETE FROM files WHERE id = ?', [req.params.id]);
      }
      
      res.json({ success: true });
    } catch (error) {
      console.error('Delete error:', error);
      res.status(500).json({ error: 'Failed to delete file' });
    }
  });

  app.get('/api/files/:id', async (req, res) => {
    try {
      const [rows] = await pool.execute('SELECT * FROM files WHERE id = ?', [req.params.id]);
      const file = (rows as any)[0];
      if (!file) return res.status(404).json({ error: 'File not found' });
      res.json(file);
    } catch (error) {
      console.error('Fetch error:', error);
      res.status(500).json({ error: 'Failed to fetch file' });
    }
  });

  // Serve uploaded files
  app.use('/uploads', express.static(UPLOADS_DIR));

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
