# Database Schema - Lingchan Beauty

## Tổng quan
Hệ thống đặt lịch dịch vụ beauty cho salon Lingchan Beauty, hỗ trợ quản lý:
- Người dùng (User/Customer)
- Dịch vụ (Services)
- Đặt lịch (Bookings)
- Nhân viên (Staff/Technicians)
- Quản trị viên (Admin)

---

## Schema Thiết kế

### 1. USERS (Người dùng)
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  phone VARCHAR(20) UNIQUE,
  full_name VARCHAR(255) NOT NULL,
  cccd VARCHAR(20) UNIQUE, -- ID card number
  role ENUM('customer', 'staff', 'admin') DEFAULT 'customer',
  avatar_url VARCHAR(500),
  date_of_birth DATE,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 2. SERVICES (Dịch vụ)
```sql
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL, -- e.g., "Khử thâm môi"
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  duration_minutes INT NOT NULL, -- thời gian dịch vụ (phút)
  category VARCHAR(100), -- e.g., "Lip care", "Skincare"
  is_active BOOLEAN DEFAULT true,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. BOOKINGS (Đặt lịch)
```sql
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES users(id),
  service_id UUID NOT NULL REFERENCES services(id),
  staff_id UUID REFERENCES users(id), -- nhân viên thực hiện
  booking_date DATE NOT NULL,
  booking_time TIME NOT NULL,
  status ENUM('pending', 'confirmed', 'completed', 'cancelled') DEFAULT 'pending',
  notes TEXT, -- ghi chú từ khách hàng
  face_photo_url VARCHAR(500), -- ảnh khuôn mặt khách
  price_at_time DECIMAL(10, 2), -- giá tại thời điểm đặt
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_customer (customer_id),
  INDEX idx_service (service_id),
  INDEX idx_date (booking_date),
  INDEX idx_status (status)
);
```

### 4. TESTIMONIALS (Đánh giá/Nhận xét)
```sql
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES bookings(id),
  customer_id UUID NOT NULL REFERENCES users(id),
  rating INT CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  before_after_photos VARCHAR(1000), -- JSON array of URLs
  is_approved BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 5. PORTFOLIO (Danh mục tác phẩm)
```sql
CREATE TABLE portfolio_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  service_id UUID REFERENCES services(id),
  before_image_url VARCHAR(500),
  after_image_url VARCHAR(500),
  staff_id UUID REFERENCES users(id), -- nhân viên thực hiện
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 6. SCHEDULE AVAILABILITY (Lịch trực của nhân viên)
```sql
CREATE TABLE staff_schedules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  staff_id UUID NOT NULL REFERENCES users(id),
  day_of_week INT CHECK (day_of_week >= 0 AND day_of_week <= 6), -- 0=Sunday, 6=Saturday
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 7. BUSINESS SETTINGS (Cài đặt kinh doanh)
```sql
CREATE TABLE business_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_key VARCHAR(255) UNIQUE NOT NULL,
  setting_value TEXT,
  description VARCHAR(500),
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Example data:
-- ('salon_name', 'Lingchan Beauty', 'Tên salon')
-- ('phone', '0xxx-xxx-xxx', 'Số điện thoại chính')
-- ('email', 'contact@lingchan.com', 'Email chính')
-- ('address', '...', 'Địa chỉ salon')
-- ('opening_hours', 'JSON', 'Giờ hoạt động')
```

---

## Relationships Diagram

```
USERS
├── Roles: customer, staff, admin
├── 1:N → BOOKINGS (customer_id)
├── 1:N → BOOKINGS (staff_id)
├── 1:N → TESTIMONIALS (customer_id)
└── 1:N → PORTFOLIO_ITEMS (staff_id)

SERVICES
├── 1:N → BOOKINGS
└── 1:N → PORTFOLIO_ITEMS

BOOKINGS
├── N:1 → USERS (customer)
├── N:1 → USERS (staff)
├── N:1 → SERVICES
└── 1:N → TESTIMONIALS

TESTIMONIALS
├── N:1 → BOOKINGS
└── N:1 → USERS

PORTFOLIO_ITEMS
├── N:1 → USERS (staff)
└── N:1 → SERVICES

STAFF_SCHEDULES
└── N:1 → USERS (staff)
```

---

## Recommended Database Options

### Option 1: PostgreSQL (Recommended for this project)
**Advantages:**
- Mạnh mẽ, đáng tin cậy
- Hỗ trợ UUID native
- Tốt cho dữ liệu có cấu trúc
- JSONB để lưu các kiểu dữ liệu động

**Setup:**
```bash
npm install pg
npm install -D @types/pg
```

### Option 2: MongoDB
**Advantages:**
- Linh hoạt với schema
- Tốt cho dữ liệu không có cấu trúc nhặt
- Scaling dễ dàng

**Collections:**
```javascript
// Users
{ _id, email, password_hash, phone, full_name, cccd, role, avatar_url, created_at }

// Services
{ _id, name, description, price, duration_minutes, category, image_url }

// Bookings
{ _id, customer_id, service_id, staff_id, booking_date, booking_time, status, notes, face_photo_url }

// Testimonials
{ _id, booking_id, customer_id, rating, comment, is_approved }

// PortfolioItems
{ _id, title, description, service_id, before_image_url, after_image_url }
```

### Option 3: Supabase (PostgreSQL + Auth + Storage)
**Advantages:**
- Hosted PostgreSQL
- Built-in authentication
- File storage integration
- Real-time updates
- Rất phù hợp với Next.js

**Setup:**
```bash
npm install @supabase/supabase-js
npm install @supabase/auth-helpers-nextjs
```

---

## Indexes cần thiết (PostgreSQL)

```sql
-- Booking queries
CREATE INDEX idx_bookings_customer ON bookings(customer_id);
CREATE INDEX idx_bookings_staff ON bookings(staff_id);
CREATE INDEX idx_bookings_service ON bookings(service_id);
CREATE INDEX idx_bookings_date ON bookings(booking_date);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_date_status ON bookings(booking_date, status);

-- User queries
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_phone ON users(phone);
CREATE INDEX idx_users_role ON users(role);

-- Testimonial queries
CREATE INDEX idx_testimonials_customer ON testimonials(customer_id);
CREATE INDEX idx_testimonials_approved ON testimonials(is_approved);
```

---

## Migration Strategy

1. **Phase 1**: Tạo schema cơ bản (Users, Services, Bookings)
2. **Phase 2**: Thêm Testimonials & Portfolio
3. **Phase 3**: Tối ưu hóa indexes & caching

---

## Data Validation Rules

- **Email**: Valid email format, unique
- **Phone**: Vietnamese phone number (10 digits starting with 0)
- **CCCD**: 9 or 12 digits
- **Booking Date**: Không được ở quá khứ
- **Price**: > 0
- **Rating**: 1-5
- **Duration**: > 0 minutes

---

## Next Steps

1. Chọn database system (PostgreSQL/MongoDB/Supabase)
2. Setup connection pool
3. Tạo migration scripts
4. Seed sample data
5. Xây dựng API routes (CRUD operations)
