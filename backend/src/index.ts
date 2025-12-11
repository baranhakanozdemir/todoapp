import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import todosRouter from './routes/todos';
import categoriesRouter from './routes/categories';

const app: Express = express();
const PORT = process.env.PORT || 6000;

// Middleware
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req: Request, res: Response, next: NextFunction) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api/todos', todosRouter);
app.use('/api/categories', categoriesRouter);

// Health check endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ success: false, error: 'Endpoint not found' });
});

// Global error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', err.message);
  res.status(500).json({ success: false, error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📝 API endpoints available:`);
  console.log(`   - GET    /api/todos`);
  console.log(`   - GET    /api/todos/:id`);
  console.log(`   - POST   /api/todos`);
  console.log(`   - PUT    /api/todos/:id`);
  console.log(`   - PATCH  /api/todos/:id/toggle`);
  console.log(`   - DELETE /api/todos/:id`);
  console.log(`   - GET    /api/categories`);
  console.log(`   - GET    /api/categories/:id`);
  console.log(`   - GET    /api/categories/:id/todos`);
  console.log(`   - POST   /api/categories`);
  console.log(`   - PUT    /api/categories/:id`);
  console.log(`   - DELETE /api/categories/:id`);
});

