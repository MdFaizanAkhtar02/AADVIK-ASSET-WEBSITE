-- Create blogs table for dynamic blog posts
CREATE TABLE IF NOT EXISTS blogs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug VARCHAR(255) UNIQUE NOT NULL,
  title VARCHAR(500) NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  category VARCHAR(100) NOT NULL,
  date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample blogs (these will be updated/replaced with real content)
INSERT INTO blogs (slug, title, excerpt, category, date) VALUES
(
  'role-of-financial-advisor',
  'The role of a financial advisor in helping you invest in mutual funds',
  'A financial advisor serves as your trusted guide through the complex world of mutual fund investments. They help you understand your risk profile, identify suitable investment options, and create a personalized strategy aligned with your financial goals.',
  'Investment Tips',
  CURRENT_TIMESTAMP
),
(
  'what-is-mutual-fund',
  'What is a mutual fund and how do Mutual Funds work? - Aadvik Asset',
  'A mutual fund pools money from multiple investors to create a diversified portfolio of stocks, bonds, or other securities managed by professional fund managers. This democratizes investing by allowing individuals to access professionally managed portfolios.',
  'Education',
  CURRENT_TIMESTAMP
)
ON CONFLICT (slug) DO NOTHING;
