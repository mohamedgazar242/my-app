# Three-Tier App with Docker & Jenkins CI/CD

## هيكل المشروع
```
my-app/
├── frontend/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   └── src/
│       ├── index.js
│       └── App.js
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── src/
│   │   └── index.js
│   └── tests/
│       └── app.test.js
├── docker-compose.yml
├── Jenkinsfile
└── README.md
```

## تشغيل المشروع

```bash
# تشغيل كل الـ containers
docker-compose up --build

# تشغيل في الخلفية
docker-compose up -d --build

# وقف المشروع
docker-compose down

# وقف وحذف البيانات
docker-compose down -v
```

## الروابط بعد التشغيل

| الخدمة     | الرابط                    |
|------------|---------------------------|
| Frontend   | http://localhost           |
| Backend    | http://localhost:3000      |
| Database   | localhost:5432             |

## الـ API Endpoints

| Method | Endpoint       | الوصف                |
|--------|----------------|----------------------|
| GET    | /health        | فحص حالة السيرفر      |
| GET    | /users         | جلب كل المستخدمين     |
| GET    | /users/:id     | جلب مستخدم بالـ ID    |
| POST   | /users         | إضافة مستخدم جديد     |
| PUT    | /users/:id     | تعديل مستخدم           |
| DELETE | /users/:id     | حذف مستخدم             |
