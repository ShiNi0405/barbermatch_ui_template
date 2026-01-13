# Button-to-SQL Mapping Guide for BarberMatch

This guide shows how to connect UI buttons to SQL database operations in your BarberMatch application.

---

## Architecture Flow

```
┌─────────────────┐
│  User clicks    │
│  Button in UI   │
└────────┬────────┘
         │
         ▼
┌─────────────────────┐
│  Screen Component   │
│  (Presentation)     │
│  - BookingScreen    │
│  - AuthScreen       │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  Service Layer      │
│  (Business Logic)   │
│  - bookingService   │
│  - authService      │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  API Layer          │
│  (Data Access)      │
│  - appointmentApi   │
│  - userApi          │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  Supabase Client    │
│  Executes SQL       │
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  PostgreSQL DB      │
│  (Data Storage)     │
└─────────────────────┘
```

---

## Example 1: Book Appointment Button

### Step 1: UI Component (`app/(customer)/book/[id].tsx`)

```tsx
import { TouchableOpacity, Text } from 'react-native';
import { useState } from 'react';
import { createAppointment } from '@/api/appointmentApi';

export default function BookAppointmentScreen() {
  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedDateTime, setSelectedDateTime] = useState('');
  const [loading, setLoading] = useState(false);

  // 🔴 BUTTON HANDLER - This is where it starts
  const handleBookAppointment = async () => {
    setLoading(true);
    
    try {
      // Call API layer
      const appointment = await createAppointment(
        customerId,      // UUID of logged-in customer
        barberId,        // UUID of selected barber
        selectedDateTime, // "2025-12-04T10:00:00Z"
        selectedServices  // [{ id: 'xxx', name: 'Haircut', price: 25 }]
      );
      
      console.log('✅ Appointment created:', appointment);
      alert('Appointment requested successfully!');
      
    } catch (error) {
      console.error('❌ Booking failed:', error);
      alert('Failed to book appointment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableOpacity 
      onPress={handleBookAppointment}
      disabled={loading}
    >
      <Text>Book Appointment</Text>
    </TouchableOpacity>
  );
}
```

---

### Step 2: API Layer (`api/appointmentApi.ts`)

```typescript
import { supabase } from '../lib/supabase';

/**
 * 🟢 API FUNCTION - Called by button handler
 * This function executes the SQL INSERT operation
 */
export async function createAppointment(
  customerId: string,
  barberId: string,
  startTime: string,
  services: object
) {
  // Validation
  if (!customerId) throw new Error("Missing customerId");
  if (!barberId) throw new Error("Missing barberId");
  
  try {
    // 🔵 SQL EXECUTION - Supabase translates this to SQL
    const { data, error } = await supabase
      .from('appointments')           // TABLE NAME
      .insert({                       // SQL INSERT
        customer_id: customerId,      // Column: customer_id
        barber_id: barberId,          // Column: barber_id
        start_time: startTime,        // Column: start_time
        services: services,           // Column: services (JSONB)
        status: 'requested'           // Column: status
      })
      .select()                       // SQL SELECT (return inserted row)
      .single();                      // Get single row
    
    if (error) {
      throw new Error(`Failed to create appointment: ${error.message}`);
    }
    
    return data; // Return inserted appointment
    
  } catch (err: any) {
    throw new Error(`Unexpected error: ${err.message}`);
  }
}
```

---

### Step 3: SQL Query (What Supabase Executes)

```sql
-- 🟣 ACTUAL SQL EXECUTED IN POSTGRESQL DATABASE

INSERT INTO appointments (
  customer_id,
  barber_id,
  start_time,
  services,
  status,
  created_at
) VALUES (
  '63172199-3389-4047-99a8-cfe2bf9fe32e',  -- customerId
  'b14c4580-6b15-4fb6-b015-52a2c11eb8df',  -- barberId
  '2025-12-04T10:00:00Z',                  -- startTime
  '{"name": "Haircut", "price": 25}',      -- services (JSON)
  'requested',                              -- status
  NOW()                                     -- created_at (auto)
)
RETURNING *;  -- Return the inserted row
```

---

## Example 2: Cancel Appointment Button

### Step 1: UI Component

```tsx
import { TouchableOpacity, Text } from 'react-native';

export default function AppointmentCard({ appointment }) {
  
  // 🔴 CANCEL BUTTON HANDLER
  const handleCancelAppointment = async () => {
    try {
      await updateAppointmentStatus(appointment.id, 'cancelled');
      alert('Appointment cancelled');
    } catch (error) {
      alert('Failed to cancel appointment');
    }
  };

  return (
    <TouchableOpacity onPress={handleCancelAppointment}>
      <Text>Cancel Appointment</Text>
    </TouchableOpacity>
  );
}
```

---

### Step 2: Create API Function (`api/appointmentApi.ts`)

```typescript
/**
 * 🟢 UPDATE APPOINTMENT STATUS
 */
export async function updateAppointmentStatus(
  appointmentId: string,
  status: 'confirmed' | 'cancelled' | 'completed'
) {
  const { data, error } = await supabase
    .from('appointments')
    .update({ status: status })         // SQL UPDATE
    .eq('id', appointmentId)            // WHERE id = appointmentId
    .select()
    .single();
  
  if (error) throw new Error(error.message);
  return data;
}
```

---

### Step 3: SQL Query

```sql
-- 🟣 ACTUAL SQL EXECUTED

UPDATE appointments
SET 
  status = 'cancelled',
  updated_at = NOW()
WHERE id = '550e8400-e29b-41d4-a716-446655440000';

-- Returns the updated row
```

---

## Example 3: Sign Up Button

### Step 1: UI Component (`app/auth.tsx`)

```tsx
const handleSignUp = async () => {
  try {
    // Call authentication service
    const { data, error } = await signUp(email, password, fullName);
    
    if (error) {
      alert('Sign up failed: ' + error.message);
      return;
    }
    
    // Navigate to role selection
    router.push('/role-selection');
    
  } catch (error) {
    alert('Unexpected error during sign up');
  }
};
```

---

### Step 2: Service Layer (`services/authService.ts`)

```typescript
import { supabase } from '../lib/supabase';

/**
 * 🟢 SIGN UP SERVICE
 */
export async function signUp(
  email: string, 
  password: string, 
  fullName: string
) {
  // Call Supabase Auth (creates user in auth.users table)
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  });
  
  // After auth success, create profile in public.users table
  if (data.user) {
    await createUserProfile({
      id: data.user.id,
      email: email,
      name: fullName,
      role: 'customer' // or get from user selection
    });
  }
  
  return { data, error };
}
```

---

### Step 3: API Layer (`api/userApi.ts`)

```typescript
/**
 * 🟢 CREATE USER PROFILE
 */
export async function createUserProfile(profile: {
  id: string;
  email: string;
  role: string;
  name: string;
}) {
  const { error } = await supabase
    .from('users')
    .insert(profile);
  
  return { error };
}
```

---

### Step 4: SQL Queries

```sql
-- 🟣 QUERY 1: Supabase Auth creates user
INSERT INTO auth.users (
  id,
  email,
  encrypted_password,
  raw_user_meta_data
) VALUES (
  gen_random_uuid(),
  'user@example.com',
  crypt('password123', gen_salt('bf')),
  '{"full_name": "John Doe"}'::jsonb
);

-- 🟣 QUERY 2: Create public profile
INSERT INTO public.users (
  id,
  email,
  name,
  role,
  created_at
) VALUES (
  '63172199-3389-4047-99a8-cfe2bf9fe32e',
  'user@example.com',
  'John Doe',
  'customer',
  NOW()
);
```

---

## Example 4: View Appointments Button

### Step 1: UI Component

```tsx
import { useEffect, useState } from 'react';
import { readCustomerAppointments } from '@/api/appointmentApi';

export default function AppointmentsScreen() {
  const [appointments, setAppointments] = useState([]);
  
  // 🔴 LOAD APPOINTMENTS ON SCREEN OPEN
  useEffect(() => {
    loadAppointments();
  }, []);
  
  const loadAppointments = async () => {
    try {
      const { data } = await readCustomerAppointments(customerId);
      setAppointments(data || []);
    } catch (error) {
      console.error('Failed to load appointments');
    }
  };
  
  // 🔴 REFRESH BUTTON HANDLER
  const handleRefresh = () => {
    loadAppointments();
  };

  return (
    <>
      <TouchableOpacity onPress={handleRefresh}>
        <Text>Refresh</Text>
      </TouchableOpacity>
      {/* Display appointments */}
    </>
  );
}
```

---

### Step 2: API Layer

```typescript
/**
 * 🟢 READ CUSTOMER APPOINTMENTS
 */
export async function readCustomerAppointments(customerId: string) {
  const { data, error } = await supabase
    .from('appointments')
    .select('*')                    // SELECT *
    .eq('customer_id', customerId)  // WHERE customer_id = ?
    .order('start_time', { ascending: true }); // ORDER BY start_time ASC
  
  if (error) {
    console.error('Error fetching appointments:', error);
    return { data: null, error };
  }
  
  return { data, error: null };
}
```

---

### Step 3: SQL Query

```sql
-- 🟣 ACTUAL SQL EXECUTED

SELECT *
FROM appointments
WHERE customer_id = '63172199-3389-4047-99a8-cfe2bf9fe32e'
ORDER BY start_time ASC;
```

---

## Complete Button Mapping Table

| Button/Action | Screen | API Function | SQL Operation | Table |
|---------------|--------|--------------|---------------|-------|
| **Sign Up** | `app/auth.tsx` | `authService.signUp()` | `INSERT INTO auth.users` | `auth.users` |
| **Sign In** | `app/auth.tsx` | `authService.signIn()` | `SELECT FROM auth.users` | `auth.users` |
| **Select Role** | `app/role-selection.tsx` | `userApi.updateUserRole()` | `UPDATE users SET role` | `users` |
| **Book Appointment** | `app/(customer)/book/[id].tsx` | `appointmentApi.createAppointment()` | `INSERT INTO appointments` | `appointments` |
| **Cancel Appointment** | `app/(customer)/appointments.tsx` | `appointmentApi.updateAppointmentStatus()` | `UPDATE appointments` | `appointments` |
| **Accept Appointment** | `app/(barber)/dashboard.tsx` | `appointmentApi.updateAppointmentStatus()` | `UPDATE appointments` | `appointments` |
| **Reject Appointment** | `app/(barber)/dashboard.tsx` | `appointmentApi.updateAppointmentStatus()` | `UPDATE appointments` | `appointments` |
| **Complete Appointment** | `app/(barber)/appointments.tsx` | `appointmentApi.updateAppointmentStatus()` | `UPDATE appointments` | `appointments` |
| **View Appointments** | `app/(customer)/appointments.tsx` | `appointmentApi.readCustomerAppointments()` | `SELECT FROM appointments` | `appointments` |
| **Search Barbers** | `app/(customer)/search.tsx` | `barberApi.searchBarbers()` | `SELECT FROM barbers` | `barbers` |
| **Add to Favorites** | `app/(customer)/barber/[id].tsx` | `favoriteApi.addFavorite()` | `INSERT INTO favorites` | `favorites` |
| **Try AI Hairstyle** | `app/ai/tryout.tsx` | `aiApi.generateHairstyle()` | `INSERT INTO ai_suggestions` | `ai_suggestions` |

---

## Implementation Checklist

### ✅ Step-by-Step Guide

1. **Create API Function** (`api/appointmentApi.ts`)
   ```typescript
   export async function yourFunctionName(params) {
     const { data, error } = await supabase
       .from('table_name')
       .insert/update/select/delete({ ... });
     
     if (error) throw error;
     return data;
   }
   ```

2. **Import in Screen** (`app/yourscreen.tsx`)
   ```typescript
   import { yourFunctionName } from '@/api/appointmentApi';
   ```

3. **Create Button Handler**
   ```typescript
   const handleButtonClick = async () => {
     try {
       const result = await yourFunctionName(params);
       console.log('Success:', result);
     } catch (error) {
       console.error('Error:', error);
     }
   };
   ```

4. **Attach to Button**
   ```tsx
   <TouchableOpacity onPress={handleButtonClick}>
     <Text>Button Label</Text>
   </TouchableOpacity>
   ```

---

## Common Supabase Operations

### CREATE (INSERT)
```typescript
const { data, error } = await supabase
  .from('table_name')
  .insert({ column1: value1, column2: value2 })
  .select();
```

### READ (SELECT)
```typescript
const { data, error } = await supabase
  .from('table_name')
  .select('*')
  .eq('column', value);
```

### UPDATE
```typescript
const { data, error } = await supabase
  .from('table_name')
  .update({ column: newValue })
  .eq('id', recordId);
```

### DELETE
```typescript
const { data, error } = await supabase
  .from('table_name')
  .delete()
  .eq('id', recordId);
```

---

## Best Practices

1. **Always handle errors**
   ```typescript
   try {
     const result = await apiFunction();
   } catch (error) {
     console.error('Error:', error);
     alert('Operation failed');
   }
   ```

2. **Show loading state**
   ```typescript
   const [loading, setLoading] = useState(false);
   
   const handleAction = async () => {
     setLoading(true);
     try {
       await apiFunction();
     } finally {
       setLoading(false);
     }
   };
   ```

3. **Validate input before API call**
   ```typescript
   if (!selectedDateTime) {
     alert('Please select a date and time');
     return;
   }
   ```

4. **Provide user feedback**
   ```typescript
   alert('Appointment booked successfully!');
   // or use Toast/Snackbar for better UX
   ```

---

## Next Steps

1. Review existing API functions in `api/` folder
2. Implement missing API functions based on table above
3. Connect buttons in your screens to API functions
4. Test each button thoroughly
5. Add error handling and loading states

For SECJ2203 documentation, map each button to its corresponding:
- Use Case ID (e.g., UC007 - Book Appointment)
- Sequence Diagram ID (e.g., SD007)
- SQL Query in the database design section
