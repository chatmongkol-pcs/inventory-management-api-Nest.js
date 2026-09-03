<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License


# Inventory Management API

REST API สำหรับระบบจัดการคลังสินค้า (Inventory Management) พัฒนาด้วย NestJS, Prisma และ MySQL รองรับการจัดการผู้ใช้งาน สินค้า หมวดหมู่ ซัพพลายเออร์ หน่วยนับ และการรับ-จ่ายสินค้าเข้า-ออกคลัง พร้อมระบบยืนยันตัวตนและกำหนดสิทธิ์ตามบทบาท

## สารบัญ

- [Tech Stack](#tech-stack)
- [ฟีเจอร์หลัก](#ฟีเจอร์หลัก)
- [โครงสร้างฐานข้อมูล](#โครงสร้างฐานข้อมูล)
- [การติดตั้ง](#การติดตั้ง)
- [Environment Variables](#environment-variables)
- [การรันโปรเจกต์](#การรันโปรเจกต์)
- [API Documentation](#api-documentation)
- [Role และสิทธิ์การเข้าถึง](#role-และสิทธิ์การเข้าถึง)
- [โครงสร้างโปรเจกต์](#โครงสร้างโปรเจกต์)
- [คำสั่งที่ใช้บ่อย](#คำสั่งที่ใช้บ่อย)

---

## Tech Stack

| หมวด | เทคโนโลยี |
|---|---|
| Framework | NestJS |
| ภาษา | TypeScript |
| ORM | Prisma (Prisma 6) |
| Database | MySQL 8.0 |
| Authentication | JWT (Passport.js) |
| Password Hashing | bcrypt |
| Validation | class-validator, class-transformer |
| API Documentation | Swagger (OpenAPI) |
| Container | Docker (MySQL) |

## ฟีเจอร์หลัก

- **Authentication** — Register, Login, JWT-based auth
- **User Management** — CRUD, Pagination, Search
- **Role-based Authorization** — ADMIN, MANAGER, STAFF
- **Category Management** — CRUD
- **Supplier Management** — CRUD
- **Unit Management** — CRUD (หน่วยนับสินค้า)
- **Product Management** — CRUD, Search, Filter, Sort, Pagination
- **Stock In** — รับสินค้าเข้าคลัง พร้อมบันทึกประวัติ (Transaction-safe)
- **Stock Out** — เบิกสินค้าออกจากคลัง พร้อมตรวจสอบสต็อกคงเหลือและป้องกัน Race Condition
- **Dashboard** — สรุปภาพรวม (จำนวนสินค้า, ซัพพลายเออร์, สินค้าใกล้หมด, ยอดรับเข้า-เบิกออกรายเดือน)
- **Swagger UI** — ทดสอบ API ผ่านหน้าเว็บได้ทันที

## โครงสร้างฐานข้อมูล

ระบบมี 7 ตารางหลัก พร้อมความสัมพันธ์แบบ One-to-Many ทั้งหมด และใช้ `onDelete: Restrict` เพื่อป้องกันข้อมูลเสียหายจากการลบข้อมูลที่มีการอ้างอิงอยู่

```
roles          1 ── N  users
categories     1 ── N  products
suppliers      1 ── N  products
units          1 ── N  products
products       1 ── N  stock_transactions
users          1 ── N  stock_transactions
```

รายละเอียด schema ทั้งหมดอยู่ที่ `prisma/schema.prisma`

## การติดตั้ง

### สิ่งที่ต้องมีก่อนเริ่ม

- Node.js 18+
- Docker Desktop (สำหรับรัน MySQL)
- npm

### ขั้นตอนติดตั้ง

```bash
# 1. Clone โปรเจกต์
git clone <repository-url>
cd inventory-management-api

# 2. ติดตั้ง dependencies
npm install

# 3. คัดลอกไฟล์ environment variables ตัวอย่าง
cp .env.example .env

# 4. แก้ไขค่าใน .env ให้ตรงกับเครื่องของตัวเอง (ดูหัวข้อ Environment Variables ด้านล่าง)

# 5. เปิด Docker Desktop แล้วรัน MySQL container
docker compose up -d

# 6. สร้างตารางในฐานข้อมูล
npx prisma migrate dev

# 7. Generate Prisma Client
npx prisma generate

# 8. รันแอปพลิเคชัน
npm run start:dev
```

## Environment Variables

สร้างไฟล์ `.env` ที่ root ของโปรเจกต์ (ดูตัวอย่างที่ `.env.example`)

| ตัวแปร | คำอธิบาย | ตัวอย่าง |
|---|---|---|
| `NODE_ENV` | โหมดการรัน | `development` |
| `PORT` | พอร์ตที่แอปรัน | `3000` |
| `DATABASE_URL` | Connection string ของ MySQL | `mysql://root:@localhost:3307/inventory_db` |
| `JWT_SECRET` | Secret key สำหรับเซ็น JWT (ควรสุ่มอย่างน้อย 32 ตัวอักษร) | สร้างด้วย `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"` |
| `JWT_EXPIRES_IN` | อายุของ JWT token | `1d` |

**คำเตือน:** ห้าม commit ไฟล์ `.env` ขึ้น Git เด็ดขาด เพราะมีข้อมูล credential สำคัญอยู่

## การรันโปรเจกต์

### ทุกครั้งที่เปิดเครื่องใหม่มาทำงานต่อ

```bash
# 1. เปิด Docker Desktop ก่อน แล้วรอให้สถานะเป็น running

# 2. เข้าโฟลเดอร์โปรเจกต์
cd inventory-management-api

# 3. สตาร์ท MySQL container
docker compose up -d

# 4. รันแอป
npm run start:dev
```

แอปจะรันที่ `http://localhost:3000`

### คำสั่งที่ไม่ต้องรันซ้ำ (ทำครั้งเดียวพอ)

- `npx prisma generate` — รันใหม่เฉพาะตอนแก้ `schema.prisma`
- `npx prisma migrate dev` — รันใหม่เฉพาะตอนเพิ่ม/แก้โครงสร้างตาราง
- `npm install` — รันใหม่เฉพาะตอนมี dependency ใหม่เพิ่มเข้ามา

## API Documentation

หลังรันแอปแล้ว เข้าดู API ทั้งหมดพร้อมทดสอบได้ที่:

```
http://localhost:3000/api-docs
```

### วิธีทดสอบผ่าน Swagger

1. เรียก `POST /auth/register` เพื่อสมัครสมาชิก (ต้องมี `roleId` ที่มีอยู่จริงในตาราง `roles`)
2. เรียก `POST /auth/login` เพื่อรับ `accessToken`
3. กดปุ่ม **Authorize** ที่มุมขวาบนของหน้า Swagger แล้ววาง token (ไม่ต้องใส่คำว่า `Bearer` นำหน้า)
4. ทดสอบ endpoint อื่น ๆ ได้ทันทีโดยไม่ต้องแนบ token ซ้ำ

### กลุ่ม Endpoint หลัก

| กลุ่ม | Base Path | คำอธิบาย |
|---|---|---|
| Authentication | `/auth` | register, login |
| Users | `/users` | จัดการผู้ใช้งาน |
| Categories | `/categories` | จัดการหมวดหมู่สินค้า |
| Suppliers | `/suppliers` | จัดการซัพพลายเออร์ |
| Units | `/units` | จัดการหน่วยนับ |
| Products | `/products` | จัดการสินค้า |
| Stock Transactions | `/stock-transactions` | รับเข้า (`/in`) และเบิกออก (`/out`) |
| Dashboard | `/dashboard` | สรุปภาพรวมระบบ |

## Role และสิทธิ์การเข้าถึง

ระบบมี 3 บทบาท: `ADMIN`, `MANAGER`, `STAFF`

| Action | ADMIN | MANAGER | STAFF |
|---|:---:|:---:|:---:|
| จัดการ User | ✅ | ดูได้ | ❌ |
| จัดการ Category/Supplier/Unit | ✅ | ✅ | ดูได้ |
| จัดการ Product | ✅ | ✅ | ดูได้ |
| ลบข้อมูล | ✅ | ❌ | ❌ |
| Stock In / Stock Out | ✅ | ✅ | ✅ |
| Dashboard | ✅ | ✅ | ❌ |

**หมายเหตุ:** ต้องมีข้อมูลในตาราง `roles` (`ADMIN`, `MANAGER`, `STAFF` — ตัวพิมพ์ใหญ่ทั้งหมด) ก่อนจึงจะสมัครสมาชิกและกำหนด role ได้

## โครงสร้างโปรเจกต์

```
src/
├── auth/                  # Authentication, Guards, Decorators, Role enum
├── users/                 # User Management
├── categories/             # Category Management
├── suppliers/              # Supplier Management
├── units/                  # Unit Management
├── products/                # Product Management
├── stock-transactions/      # Stock In / Stock Out
├── dashboard/               # Dashboard Summary
├── prisma/                  # PrismaService (Global)
├── config/                  # Configuration + Validation Schema
├── app.module.ts
└── main.ts

prisma/
├── schema.prisma            # Database schema
└── migrations/               # Migration history

docker-compose.yml            # MySQL container config
```

## คำสั่งที่ใช้บ่อย

```bash
# ดูข้อมูลในฐานข้อมูลผ่าน GUI
npx prisma studio

# สร้าง migration ใหม่หลังแก้ schema.prisma
npx prisma migrate dev --name <ชื่อการเปลี่ยนแปลง>

# ตรวจสอบ syntax ของ schema
npx prisma validate

# ดู log ของ MySQL container
docker logs inventory-mysql

# หยุด MySQL container (ข้อมูลยังอยู่)
docker compose down

# หยุดและลบข้อมูลทั้งหมดใน MySQL container
docker compose down -v
```

## หมายเหตุด้านความปลอดภัย

- Password ทุกตัวถูก hash ด้วย bcrypt (cost factor 10) ก่อนบันทึกลงฐานข้อมูล
- Endpoint ส่วนใหญ่ต้องผ่านการยืนยันตัวตนด้วย JWT (`JwtAuthGuard`) และตรวจสอบสิทธิ์ตาม role (`RolesGuard`)
- การรับ-จ่ายสินค้าใช้ Prisma Transaction เพื่อป้องกันข้อมูลไม่สอดคล้องกันหากเกิดข้อผิดพลาดระหว่างทำรายการ
- การเบิกสินค้าออก (Stock Out) มีการตรวจสอบสต็อกคงเหลือแบบ atomic ที่ระดับฐานข้อมูล เพื่อป้องกัน Race Condition เมื่อมีการทำรายการพร้อมกันหลายคน

---

พัฒนาโดย Por — โปรเจกต์นี้เป็นส่วนหนึ่งของการเรียนรู้การพัฒนา Production-ready API ด้วย NestJS + Prisma + MySQL

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
