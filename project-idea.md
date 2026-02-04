KELEN SUPPLY 		
Kelen Supply helps restaurants, kitchens, and bulk buyers get their food supplies without stress.
 We deliver essential dry food items like rice, oil, flour, sugar, and more—straight from wholesale sources to your kitchen.
No more running to the market or waiting for delayed deliveries.
 We focus on reliable supply, fair prices, and timely delivery, so you can focus on cooking and serving your customers.
Kelen Supply — we deliver what your kitchen needs

Act as a senior full-stack engineer (15+ years experience), product architect, and technical lead.
Build a Next js system using Supabase.
This is a wholesale food supply ordering system for restaurants and kitchens in The Gambia, called KelenSupply.
The system must be simple, reliable, mobile-first, and usable by non-tech-savvy users.


🔹 PHASE 1: BACKEND FOUNDATION (SUPABASE)
Tech Stack
Supabase (PostgreSQL, Auth, Storage, Realtime)


No custom backend server unless absolutely required


Authentication
Supabase Auth


Email + password (phone optional, not required now)


Roles:


admin


customer


Roles must be enforced using Row Level Security (RLS).



Database Schema (PostgreSQL)
Design simple, relational tables:
profiles
id (uuid, auth.users)


role (admin | customer)


business_name


phone


delivery_location


created_at


products
id


name


description


price


image_url


is_available (boolean)


created_at


orders
id


customer_id


status


admin_note 


created_at


order_items
id


order_id


product_id


quantity


unit_price



Order Status Enum
pending
accepted
out_of_stock
rejected
out_for_delivery
delivered


Security (VERY IMPORTANT)
Customers:


Can read/write ONLY their own profile


Can create orders


Can read ONLY their own orders


❌ Cannot update order status


Admins:


Full access to products


Full access to all orders


Can update order status and admin notes


Use Supabase RLS policies, not frontend checks.

Realtime
Orders must support real-time status updates


Customers automatically see status changes


Admin updates trigger realtime events



Storage
Supabase Storage for product images


Only admins can upload/delete images


Public read access for images



Constraints
No payments


No inventory automation


Keep schema minimal


Backend must be stable before UI starts



🔹 PHASE 2: ADMIN DASHBOARD (NEXT.JS + SUPABASE)
Purpose
Operational tool for shop owners (desktop-first)
Features
Secure admin login


Product management:


Add / edit / delete products


Upload images


Set price & availability


Order management:


View all orders


Change status via dropdown


Add optional admin notes


UI Rules
Desktop-first


Clean & fast


No animations


No customer-facing elements


Efficiency > beauty





Access Control
Only admin role can access


Redirect non-admin users automatically



🔹 PHASE 3: CUSTOMER INTERFACE (MOBILE-FIRST, APP-LIKE)
Design Goals
Must feel like a mobile app when view on a mobile phone else web make it responsive


Optimized for low-end Android phones


Large buttons, clear text, minimal reading


Features
Signup / login


Profile:


Business name


Phone
Google plus code  


Delivery location (text) 


Product browsing:


Card layout


Image, name, price


Availability clearly shown


Cart:


Increase/decrease quantity


View total


Order placement


Order history


Live order status tracking (read-only)



UI Constraints
No payments


No maps


No delivery tracking visuals


Simple language


Immediate feedback after every action








🎨 DESIGN SYSTEM
Mobile-first responsive design


Must responsive to all devices


Use color palette from the attached image:


Primary: Green


Accent: Orange


Background: Light / white


Rounded cards


Sticky bottom actions (cart / checkout)



🧭 DELIVERY ORDER (STRICT)
Backend (Supabase schema, auth, RLS, realtime)


Admin dashboard


Customer interface



✅ FINAL OUTPUT EXPECTATIONS
Clean Supabase schema


Secure RLS policies


Realtime working


Mobile-first customer UI


Admin dashboard functional


Simple, scalable, Gambian-market-ready




