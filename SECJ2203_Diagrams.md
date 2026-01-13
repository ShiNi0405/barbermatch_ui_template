# SECJ2203 System Documentation - BarberMatch Project Diagrams

> [!NOTE]
> This document contains all UML diagrams required for SECJ2203 Software Engineering System Documentation, specifically tailored for the **BarberMatch** mobile application project.

**Project Description**: BarberMatch is a mobile application that connects customers with barbers, enabling appointment booking, AI-powered hairstyle recommendations, location-based barber discovery, and service management.

---

## Table of Contents
1. [Chapter 2: Specific Requirements](#chapter-2-specific-requirements)
   - [Use Case Diagram](#221-use-case-diagram---overall-system)
   - [Domain Model](#222-domain-model-class-diagram-without-operations)
   - [State Machine Diagram](#223-state-machine-diagram)
   - [Activity Diagrams](#24-user-story-details---activity-diagrams)
   - [System Sequence Diagrams](#24-user-story-details---system-sequence-diagrams)
2. [Chapter 4: Architectural Views](#chapter-4-architectural-views)
   - [Architecture Diagram](#43-implementation-view---architecture-diagram)
   - [Package Diagrams](#43-implementation-view---package-diagrams)
   - [Class Diagrams](#44-logical-view---class-diagrams)
   - [Runtime Sequence Diagrams](#45-process-view---runtime-sequence-diagrams)
   - [Deployment Diagram](#46-physicaldeployment-view)

---

## Chapter 2: Specific Requirements

### 2.2.1 Use Case Diagram - Overall System

```mermaid
graph TB
    subgraph "BarberMatch System"
        UC001[UC001: Sign Up]
        UC002[UC002: Sign In]
        UC003[UC003: Select Role]
        UC004[UC004: View Barber Profile]
        UC005[UC005: Search Barbers]
        UC006[UC006: Discover Barbers]
        UC007[UC007: Book Appointment]
        UC008[UC008: View Appointments]
        UC009[UC009: Cancel Appointment]
        UC010[UC010: Reschedule Appointment]
        UC011[UC011: Try AI Hairstyle]
        UC012[UC012: Generate Hairstyle Suggestions]
        UC013[UC013: Add to Favorites]
        UC014[UC014: Manage Services]
        UC015[UC015: Update Barber Profile]
        UC016[UC016: View Appointment Requests]
        UC017[UC017: Accept Appointment]
        UC018[UC018: Reject Appointment]
        UC019[UC019: Complete Appointment]
        UC020[UC020: View Dashboard]
    end
    
    Customer[Customer]
    Barber[Barber]
    Guest[Guest User]
    AISystem[AI Gemini System]
    
    Guest --> UC001
    Guest --> UC002
    Customer --> UC003
    Customer --> UC004
    Customer --> UC005
    Customer --> UC006
    Customer --> UC007
    Customer --> UC008
    Customer --> UC009
    Customer --> UC010
    Customer --> UC011
    Customer --> UC013
    
    UC011 --> AISystem
    UC012 --> AISystem
    
    Barber --> UC003
    Barber --> UC014
    Barber --> UC015
    Barber --> UC016
    Barber --> UC017
    Barber --> UC018
    Barber --> UC019
    Barber --> UC020
    
    UC007 -.extends.-> UC004
    UC012 -.extends.-> UC011
```

**Figure 2.1**: Use Case Diagram for BarberMatch System showing all actors (Guest, Customer, Barber, AI System) and their interactions.

---

### 2.2.2 Domain Model (Class Diagram without Operations)

```mermaid
classDiagram
    class User {
        id: UUID
        email: String
        role: String
        name: String
        createdAt: DateTime
        lastLogin: DateTime
    }
    
    class Barber {
        id: UUID
        userId: UUID
        salonName: String
        phone: String
        address: String
        latitude: Float
        longitude: Float
        bio: String
        profileImage: String
        rating: Float
    }
    
    class Customer {
        id: UUID
        userId: UUID
        profileImage: String
        preferences: JSON
    }
    
    class Appointment {
        id: UUID
        customerId: UUID
        barberId: UUID
        startTime: DateTime
        endTime: DateTime
        services: JSON
        status: String
        notes: String
        createdAt: DateTime
    }
    
    class Service {
        id: UUID
        barberId: UUID
        name: String
        description: String
        priceType: String
        priceMin: Float
        priceMax: Float
        duration: Integer
        categoryId: UUID
    }
    
    class ServiceCategory {
        id: UUID
        name: String
        description: String
    }
    
    class Portfolio {
        id: UUID
        barberId: UUID
        imageUrl: String
        description: String
        uploadedAt: DateTime
    }
    
    class Favorite {
        id: UUID
        customerId: UUID
        barberId: UUID
        createdAt: DateTime
    }
    
    class AIHairstyleSuggestion {
        id: UUID
        customerId: UUID
        photoUrl: String
        suggestions: JSON
        faceShape: String
        createdAt: DateTime
    }
    
    User "1" -- "0..1" Barber : has
    User "1" -- "0..1" Customer : has
    Customer "1" -- "0..*" Appointment : books
    Barber "1" -- "0..*" Appointment : receives
    Barber "1" -- "0..*" Service : offers
    Service "1" -- "1" ServiceCategory : belongs to
    Barber "1" -- "0..*" Portfolio : manages
    Customer "1" -- "0..*" Favorite : saves
    Favorite "1" -- "1" Barber : references
    Customer "1" -- "0..*" AIHairstyleSuggestion : requests
```

**Figure 2.2**: Domain Model for BarberMatch showing key entities, their attributes, and relationships.

---

### 2.2.3 State Machine Diagram

#### State Machine: Appointment Status

```mermaid
stateDiagram-v2
    [*] --> Requested
    Requested --> Confirmed : barber_accepts()
    Requested --> Cancelled : barber_rejects() / customer_cancels()
    Confirmed --> InProgress : start_service()
    Confirmed --> Cancelled : customer_cancels()
    InProgress --> Completed : mark_complete()
    Completed --> [*]
    Cancelled --> [*]
    
    note right of Requested
        Customer submits
        appointment request
    end note
    
    note right of Confirmed
        Barber accepted,
        waiting for appointment time
    end note
    
    note right of Completed
        Service finished,
        payment processed
    end note
```

**Figure 2.3**: State Machine Diagram for Appointment entity showing lifecycle states and transitions.

---

#### State Machine: User Session

```mermaid
stateDiagram-v2
    [*] --> Guest
    Guest --> Authenticated : sign_up() / sign_in()
    Authenticated --> RoleSelection : no_role_assigned()
    RoleSelection --> CustomerMode : select_customer_role()
    RoleSelection --> BarberMode : select_barber_role()
    CustomerMode --> Authenticated : sign_out()
    BarberMode --> Authenticated : sign_out()
    Authenticated --> Guest : session_expires()
    Guest --> [*]
```

**Figure 2.4**: State Machine Diagram for User Session showing authentication and role selection flow.

---

### 2.4 User Story Details - Activity Diagrams

#### Activity Diagram: US001 - User Sign Up and Role Selection

```mermaid
flowchart TD
    Start([Guest Opens App]) --> OpenAuth[Navigate to Auth Screen]
    OpenAuth --> EnterDetails[Enter Email, Password, Full Name]
    EnterDetails --> ClickSignUp[Click Sign Up Button]
    ClickSignUp --> ValidateInput{Validate Input}
    
    ValidateInput -->|Invalid| ShowError[Display Validation Error]
    ShowError --> EnterDetails
    
    ValidateInput -->|Valid| CreateAccount[Create Supabase Auth Account]
    CreateAccount --> CheckAuth{Auth Successful?}
    
    CheckAuth -->|Failed| ShowAuthError[Display Auth Error]
    ShowAuthError --> EnterDetails
    
    CheckAuth -->|Success| NavigateRole[Navigate to Role Selection]
    NavigateRole --> DisplayRoles[Display Customer/Barber Options]
    DisplayRoles --> SelectRole{User Selects Role}
    
    SelectRole -->|Customer| CreateCustomerProfile[Create Customer Profile]
    SelectRole -->|Barber| CreateBarberProfile[Create Barber Profile]
    
    CreateCustomerProfile --> SaveProfile[Save to Database]
    CreateBarberProfile --> SaveProfile
    
    SaveProfile --> CheckSave{Save Successful?}
    CheckSave -->|Failed| ShowDBError[Display Database Error]
    ShowDBError --> DisplayRoles
    
    CheckSave -->|Success| RedirectDashboard{Role?}
    RedirectDashboard -->|Customer| CustomerDash[Navigate to Customer Home]
    RedirectDashboard -->|Barber| BarberDash[Navigate to Barber Dashboard]
    
    CustomerDash --> End([Registration Complete])
    BarberDash --> End
```

**Figure 2.5**: Activity Diagram for US001 - User Sign Up and Role Selection showing the complete registration flow.

---

#### Activity Diagram: US007 - Book Appointment

```mermaid
flowchart TD
    Start([Customer Selects Barber]) --> ViewProfile[View Barber Profile]
    ViewProfile --> ClickBook[Click Book Appointment]
    ClickBook --> DisplayServices[Display Available Services]
    DisplayServices --> SelectServices[Select Services]
    SelectServices --> ChooseDateTime[Choose Date and Time]
    ChooseDateTime --> AddNotes[Add Optional Notes]
    AddNotes --> ReviewBooking[Review Booking Details]
    ReviewBooking --> ConfirmDetails{Confirm Details?}
    
    ConfirmDetails -->|No| SelectServices
    ConfirmDetails -->|Yes| ValidateSlot{Check Time Slot Availability}
    
    ValidateSlot -->|Unavailable| ShowConflict[Display Time Conflict]
    ShowConflict --> ChooseDateTime
    
    ValidateSlot -->|Available| CreateAppointment[Create Appointment Record]
    CreateAppointment --> SetStatus[Set Status: Requested]
    SetStatus --> NotifyBarber[Send Notification to Barber]
    NotifyBarber --> ShowSuccess[Display Success Message]
    ShowSuccess --> UpdateUI[Update Customer Appointments List]
    UpdateUI --> End([Appointment Requested])
```

**Figure 2.6**: Activity Diagram for US007 - Book Appointment showing the complete booking workflow.

---

#### Activity Diagram: US011 - Try AI Hairstyle

```mermaid
flowchart TD
    Start([Customer Accesses AI Feature]) --> DisplayUpload[Display Upload Options]
    DisplayUpload --> ChooseMethod{Choose Photo Method}
    
    ChooseMethod -->|Take Photo| OpenCamera[Open Camera]
    ChooseMethod -->|Upload| OpenGallery[Open Photo Gallery]
    
    OpenCamera --> CapturePhoto[Capture Photo]
    OpenGallery --> SelectPhoto[Select Existing Photo]
    
    CapturePhoto --> PreviewPhoto[Preview Selected Photo]
    SelectPhoto --> PreviewPhoto
    
    PreviewPhoto --> ConfirmPhoto{Confirm Photo?}
    ConfirmPhoto -->|No| DisplayUpload
    ConfirmPhoto -->|Yes| SelectStyle[Select Hairstyle Preferences]
    
    SelectStyle --> ClickGenerate[Click Generate Button]
    ClickGenerate --> ShowProcessing[Display Processing Screen]
    ShowProcessing --> UploadToAI[Upload Photo to Gemini AI]
    UploadToAI --> AnalyzeFace[AI Analyzes Face Shape]
    AnalyzeFace --> GenerateSuggestions[Generate Hairstyle Suggestions]
    GenerateSuggestions --> CheckAI{AI Generation Success?}
    
    CheckAI -->|Failed| ShowAIError[Display AI Error]
    ShowAIError --> DisplayUpload
    
    CheckAI -->|Success| SaveSuggestions[Save Suggestions to Database]
    SaveSuggestions --> DisplayResults[Display Hairstyle Results]
    DisplayResults --> OfferBooking[Offer to Find Nearby Barbers]
    OfferBooking --> End([AI Hairstyle Complete])
```

**Figure 2.7**: Activity Diagram for US011 - Try AI Hairstyle showing the AI-powered hairstyle suggestion flow.

---

#### Activity Diagram: US017 - Accept Appointment (Barber)

```mermaid
flowchart TD
    Start([Barber Receives Notification]) --> OpenDashboard[Open Dashboard]
    OpenDashboard --> ViewPending[View Pending Requests Section]
    ViewPending --> SelectRequest[Select Appointment Request]
    SelectRequest --> ViewDetails[View Appointment Details]
    ViewDetails --> CheckAvailability[Check Personal Availability]
    CheckAvailability --> Decide{Accept or Reject?}
    
    Decide -->|Reject| ClickReject[Click Reject Button]
    ClickReject --> EnterReason[Enter Rejection Reason]
    EnterReason --> ConfirmReject[Confirm Rejection]
    ConfirmReject --> UpdateStatusCancel[Update Status: Cancelled]
    UpdateStatusCancel --> NotifyCustomerReject[Notify Customer of Rejection]
    NotifyCustomerReject --> EndReject([Request Rejected])
    
    Decide -->|Accept| ClickAccept[Click Accept Button]
    ClickAccept --> CheckConflict{Check Schedule Conflicts}
    
    CheckConflict -->|Conflict Detected| ShowWarning[Display Conflict Warning]
    ShowWarning --> ViewDetails
    
    CheckConflict -->|No Conflict| UpdateStatusConfirm[Update Status: Confirmed]
    UpdateStatusConfirm --> AddToSchedule[Add to Today's Schedule]
    AddToSchedule --> NotifyCustomerAccept[Notify Customer of Acceptance]
    NotifyCustomerAccept --> UpdateDashboard[Update Dashboard]
    UpdateDashboard --> EndAccept([Appointment Confirmed])
```

**Figure 2.8**: Activity Diagram for US017 - Accept Appointment (Barber) showing barber's appointment acceptance workflow.

---

### 2.4 User Story Details - System Sequence Diagrams

#### Sequence Diagram: SD001 - User Sign Up Scenario

```mermaid
sequenceDiagram
    actor User as Guest User
    participant UI as Sign Up UI
    participant Auth as Authentication Service
    participant Validator as Input Validator
    participant Supabase as Supabase Auth
    participant UserDAO as User DAO
    participant DB as Database
    
    User->>UI: Enter email, password, full name
    User->>UI: Click Sign Up
    
    UI->>Validator: validateSignUpData(email, password, fullName)
    Validator->>Validator: checkEmailFormat()
    Validator->>Validator: checkPasswordStrength()
    Validator->>Validator: checkNameLength()
    
    alt Validation Failed
        Validator-->>UI: validationErrors[]
        UI-->>User: Display validation errors
    else Validation Passed
        Validator-->>UI: validationSuccess
        UI->>Auth: signUp(email, password, fullName)
        Auth->>Supabase: auth.signUp()
        
        alt Auth Failed
            Supabase-->>Auth: error("Email already exists")
            Auth-->>UI: authError
            UI-->>User: Display "Email already in use"
        else Auth Success
            Supabase-->>Auth: user, session
            Auth->>UserDAO: createUserProfile(userId, email, fullName)
            UserDAO->>DB: INSERT INTO users
            DB-->>UserDAO: success
            UserDAO-->>Auth: profileCreated
            Auth-->>UI: signUpSuccess(session)
            UI->>UI: storeSessionToken()
            UI-->>User: Navigate to Role Selection
        end
    end
```

**Figure 2.9**: System Sequence Diagram SD001 for User Sign Up showing authentication and profile creation.

---

#### Sequence Diagram: SD003 - Select Role Scenario

```mermaid
sequenceDiagram
    actor User
    participant UI as Role Selection UI
    participant Workflow as Profile Workflow
    participant UserDAO as User DAO
    participant BarberDAO as Barber DAO
    participant DB as Database
    
    User->>UI: Access Role Selection Screen
    UI->>Workflow: displayRoleOptions()
    Workflow-->>UI: showRoles(Customer, Barber)
    
    User->>UI: Select Role (e.g., Customer)
    UI->>Workflow: assignRole(userId, "customer")
    Workflow->>UserDAO: updateUserRole(userId, "customer")
    UserDAO->>DB: UPDATE users SET role='customer' WHERE id=userId
    DB-->>UserDAO: success
    UserDAO-->>Workflow: roleUpdated
    
    Workflow->>Workflow: determineNextScreen(role)
    
    alt Role is Customer
        Workflow-->>UI: redirectTo("/customer/home")
        UI-->>User: Navigate to Customer Home
    else Role is Barber
        Workflow->>BarberDAO: checkBarberProfileExists(userId)
        BarberDAO->>DB: SELECT * FROM barbers WHERE user_id=userId
        DB-->>BarberDAO: recordNotFound
        BarberDAO-->>Workflow: profileDoesNotExist
        Workflow-->>UI: redirectTo("/barber/setup")
        UI-->>User: Navigate to Barber Profile Setup
    end
```

**Figure 2.10**: System Sequence Diagram SD003 for Select Role showing role assignment and navigation logic.

---

#### Sequence Diagram: SD007 - Book Appointment Scenario

```mermaid
sequenceDiagram
    actor Customer
    participant UI as Booking UI
    participant Workflow as Appointment Workflow
    participant Validator as Booking Validator
    participant ApptDAO as Appointment DAO
    participant DB as Database
    participant Notif as Notification Service
    
    Customer->>UI: Select barber and services
    Customer->>UI: Choose date and time
    Customer->>UI: Add optional notes
    Customer->>UI: Click Book Now
    
    UI->>Validator: validateBookingData(barberId, services, startTime)
    Validator->>Validator: checkServiceAvailability()
    Validator->>Validator: checkTimeSlotFormat()
    
    alt Validation Failed
        Validator-->>UI: validationErrors[]
        UI-->>Customer: Display errors
    else Validation Passed
        Validator-->>UI: validationSuccess
        UI->>Workflow: createAppointment(customerId, barberId, startTime, services, notes)
        
        Workflow->>ApptDAO: checkTimeSlotConflict(barberId, startTime)
        ApptDAO->>DB: SELECT * FROM appointments WHERE barber_id=? AND start_time=?
        DB-->>ApptDAO: conflictCheck
        
        alt Time Slot Taken
            ApptDAO-->>Workflow: conflictDetected
            Workflow-->>UI: slotUnavailable
            UI-->>Customer: Display "Time slot unavailable"
        else Time Slot Available
            ApptDAO-->>Workflow: slotAvailable
            Workflow->>ApptDAO: insertAppointment(appointmentData)
            ApptDAO->>DB: INSERT INTO appointments (status='requested')
            DB-->>ApptDAO: appointmentId
            ApptDAO-->>Workflow: appointmentCreated(appointmentId)
            
            Workflow->>Notif: notifyBarber(barberId, appointmentId)
            Notif-->>Workflow: notificationSent
            
            Workflow-->>UI: bookingSuccess(appointmentId)
            UI-->>Customer: Display "Appointment requested successfully"
        end
    end
```

**Figure 2.11**: System Sequence Diagram SD007 for Book Appointment showing the complete booking process with validation and notification.

---

#### Sequence Diagram: SD011 - Try AI Hairstyle Scenario

```mermaid
sequenceDiagram
    actor Customer
    participant UI as AI Hairstyle UI
    participant Workflow as AI Workflow
    participant Storage as Cloud Storage
    participant Gemini as Gemini AI Service
    participant AIDAO as AI Suggestion DAO
    participant DB as Database
    
    Customer->>UI: Upload/Capture photo
    UI->>UI: displayPhotoPreview()
    Customer->>UI: Select hairstyle preference
    Customer->>UI: Click Generate
    
    UI->>Workflow: generateHairstyle(photo, preferences, customerId)
    Workflow->>UI: showProcessingScreen()
    
    Workflow->>Storage: uploadPhoto(photo)
    Storage-->>Workflow: photoUrl
    
    Workflow->>Gemini: analyzePhoto(photoUrl, preferences)
    Gemini->>Gemini: detectFaceShape()
    Gemini->>Gemini: analyzeFacialFeatures()
    Gemini->>Gemini: generateSuggestions()
    
    alt AI Processing Failed
        Gemini-->>Workflow: error("Unable to detect face")
        Workflow-->>UI: aiError
        UI-->>Customer: Display "Please upload a clearer photo"
    else AI Processing Success
        Gemini-->>Workflow: suggestions(faceShape, hairstyles[])
        
        Workflow->>AIDAO: saveSuggestion(customerId, photoUrl, suggestions)
        AIDAO->>DB: INSERT INTO ai_hairstyle_suggestions
        DB-->>AIDAO: suggestionId
        AIDAO-->>Workflow: saved(suggestionId)
        
        Workflow-->>UI: displayResults(suggestions)
        UI-->>Customer: Show hairstyle suggestions with images
        UI-->>Customer: Offer "Find nearby barbers"
    end
```

**Figure 2.12**: System Sequence Diagram SD011 for AI Hairstyle feature showing integration with Gemini AI and cloud storage.

---

#### Sequence Diagram: SD017 - Accept Appointment (Barber) Scenario

```mermaid
sequenceDiagram
    actor Barber
    participant UI as Dashboard UI
    participant Workflow as Appointment Workflow
    participant ApptDAO as Appointment DAO
    participant DB as Database
    participant Notif as Notification Service
    
    Barber->>UI: View pending requests
    Barber->>UI: Select appointment request
    UI->>Workflow: getAppointmentDetails(appointmentId)
    Workflow->>ApptDAO: findById(appointmentId)
    ApptDAO->>DB: SELECT * FROM appointments WHERE id=?
    DB-->>ApptDAO: appointmentData
    ApptDAO-->>Workflow: appointment
    Workflow-->>UI: displayDetails(appointment)
    
    Barber->>UI: Click Accept
    UI->>Workflow: acceptAppointment(appointmentId, barberId)
    
    Workflow->>ApptDAO: checkScheduleConflict(barberId, startTime)
    ApptDAO->>DB: SELECT * FROM appointments WHERE barber_id=? AND start_time BETWEEN ? AND ?
    DB-->>ApptDAO: conflictResults
    
    alt Schedule Conflict Detected
        ApptDAO-->>Workflow: conflictFound
        Workflow-->>UI: showConflictWarning
        UI-->>Barber: Display "You have an overlapping appointment"
    else No Conflict
        ApptDAO-->>Workflow: noConflict
        Workflow->>ApptDAO: updateAppointmentStatus(appointmentId, "confirmed")
        ApptDAO->>DB: UPDATE appointments SET status='confirmed' WHERE id=?
        DB-->>ApptDAO: success
        ApptDAO-->>Workflow: statusUpdated
        
        Workflow->>Notif: notifyCustomer(customerId, "accepted", appointmentId)
        Notif-->>Workflow: notificationSent
        
        Workflow-->>UI: acceptanceSuccess
        UI->>UI: refreshPendingList()
        UI->>UI: addToTodaySchedule()
        UI-->>Barber: Display "Appointment confirmed"
    end
```

**Figure 2.13**: System Sequence Diagram SD017 for Barber Accept Appointment showing conflict checking and customer notification.

---

## Chapter 4: Architectural Views

### 4.1 Use Case View

Same as Figure 2.1 (Use Case Diagram for BarberMatch System).

---

### 4.3 Implementation View - Architecture Diagram

```mermaid
graph TB
    subgraph "Presentation Layer - React Native (Expo)"
        UI1[Auth Screens]
        UI2[Customer Screens]
        UI3[Barber Screens]
        UI4[AI Hairstyle Screens]
        UI5[Shared Components]
    end
    
    subgraph "Business Logic Layer - Services"
        BL1[Authentication Service]
        BL2[Booking Service]
        BL3[Barber Service]
        BL4[AI Workflow Service]
        BL5[Input Validators]
        BL6[Notification Manager]
    end
    
    subgraph "Data Access Layer - API"
        DAO1[User API]
        DAO2[Appointment API]
        DAO3[Barber API]
        DAO4[Service API]
        DAO5[Supabase Client]
    end
    
    subgraph "Data Layer"
        DB[(Supabase PostgreSQL Database)]
        STORAGE[(Cloud Storage)]
    end
    
    subgraph "External Services"
        EXT1[Supabase Auth]
        EXT2[Gemini AI API]
        EXT3[Expo Notifications]
        EXT4[Expo Location Services]
    end
    
    UI1 --> BL1
    UI2 --> BL2
    UI2 --> BL3
    UI3 --> BL2
    UI3 --> BL3
    UI4 --> BL4
    
    BL1 --> BL5
    BL2 --> BL5
    BL3 --> BL5
    BL4 --> BL5
    
    BL1 --> DAO1
    BL2 --> DAO2
    BL3 --> DAO3
    BL4 --> DAO4
    
    DAO1 --> DAO5
    DAO2 --> DAO5
    DAO3 --> DAO5
    DAO4 --> DAO5
    
    DAO5 --> DB
    DAO5 --> STORAGE
    
    BL1 --> EXT1
    BL4 --> EXT2
    BL6 --> EXT3
    BL3 --> EXT4
```

**Figure 4.1**: Three-Layer Architecture Diagram for BarberMatch showing separation of concerns (Presentation, Business Logic, Data Access).

---

### 4.3 Implementation View - Package Diagrams

#### Overall Package Diagram

```mermaid
classDiagram
    class AuthenticationSubsystem {
        <<subsystem>>
    }
    
    class AppointmentManagementSubsystem {
        <<subsystem>>
    }
    
    class BarberDiscoverySubsystem {
        <<subsystem>>
    }
    
    class ServiceManagementSubsystem {
        <<subsystem>>
    }
    
    class AIHairstyleSubsystem {
        <<subsystem>>
    }
    
    class ProfileManagementSubsystem {
        <<subsystem>>
    }
    
    class User {
        id
        email
        role
        name
    }
    
    class Barber {
        id
        salonName
        rating
        address
    }
    
    class Appointment {
        id
        startTime
        status
        services
    }
    
    class Service {
        id
        name
        price
        duration
    }
    
    class AIHairstyleSuggestion {
        id
        photoUrl
        suggestions
    }
    
    AuthenticationSubsystem --> User
    AppointmentManagementSubsystem --> Appointment
    AppointmentManagementSubsystem --> User
    AppointmentManagementSubsystem --> Barber
    BarberDiscoverySubsystem --> Barber
    ServiceManagementSubsystem --> Service
    ServiceManagementSubsystem --> Barber
    AIHairstyleSubsystem --> AIHairstyleSuggestion
    AIHairstyleSubsystem --> User
    ProfileManagementSubsystem --> User
    ProfileManagementSubsystem --> Barber
```

**Figure 4.2**: Overall Package Diagram for BarberMatch showing all subsystems and domain entities.

---

#### Package Diagram: Authentication Subsystem

```mermaid
graph TB
    subgraph "Authentication Subsystem"
        subgraph "Presentation"
            AuthUI[Auth Screen]
            RoleUI[Role Selection Screen]
        end
        
        subgraph "Business Logic"
            AuthService[Authentication Service]
            InputValidator[Input Validator]
            PasswordManager[Password Manager]
        end
        
        subgraph "Data Access"
            UserDAO[User API]
            SupabaseClient[Supabase Client]
        end
        
        subgraph "External"
            SupabaseAuth[Supabase Auth Service]
        end
        
        subgraph "Domain"
            User[User Entity]
        end
    end
    
    AuthUI --> AuthService
    RoleUI --> AuthService
    AuthService --> InputValidator
    AuthService --> PasswordManager
    AuthService --> UserDAO
    UserDAO --> SupabaseClient
    SupabaseClient --> SupabaseAuth
    UserDAO --> User
```

**Figure 4.3**: Package Diagram for Authentication Subsystem showing internal structure.

---

#### Package Diagram: Appointment Management Subsystem

```mermaid
graph TB
    subgraph "Appointment Management Subsystem"
        subgraph "Presentation"
            BookingUI[Booking Screen]
            AppointmentListUI[Appointments List]
            AppointmentCardComp[Appointment Card Component]
        end
        
        subgraph "Business Logic"
            BookingService[Booking Service]
            BookingValidator[Booking Validator]
            NotificationManager[Notification Manager]
        end
        
        subgraph "Data Access"
            AppointmentDAO[Appointment API]
            SupabaseClient[Supabase Client]
        end
        
        subgraph "External"
            ExpoNotif[Expo Notifications]
        end
        
        subgraph "Domain"
            Appointment[Appointment Entity]
        end
    end
    
    BookingUI --> BookingService
    AppointmentListUI --> BookingService
    AppointmentCardComp --> BookingUI
    BookingService --> BookingValidator
    BookingService --> NotificationManager
    BookingService --> AppointmentDAO
    AppointmentDAO --> SupabaseClient
    NotificationManager --> ExpoNotif
    AppointmentDAO --> Appointment
```

**Figure 4.4**: Package Diagram for Appointment Management Subsystem.

---

#### Package Diagram: AI Hairstyle Subsystem

```mermaid
graph TB
    subgraph "AI Hairstyle Subsystem"
        subgraph "Presentation"
            TryoutUI[AI Tryout Screen]
            ProcessingUI[Processing Screen]
            ResultsUI[Results Screen]
        end
        
        subgraph "Business Logic"
            AIWorkflow[AI Workflow Service]
            ImageProcessor[Image Processor]
        end
        
        subgraph "Data Access"
            AIDAO[AI Suggestion DAO]
            StorageClient[Storage Client]
            SupabaseClient[Supabase Client]
        end
        
        subgraph "External"
            GeminiAI[Gemini AI Service]
            CloudStorage[Cloud Storage]
            ExpoCamera[Expo Camera]
            ExpoImagePicker[Expo Image Picker]
        end
        
        subgraph "Domain"
            AISuggestion[AI Hairstyle Suggestion Entity]
        end
    end
    
    TryoutUI --> AIWorkflow
    ProcessingUI --> AIWorkflow
    ResultsUI --> AIWorkflow
    TryoutUI --> ExpoCamera
    TryoutUI --> ExpoImagePicker
    AIWorkflow --> ImageProcessor
    AIWorkflow --> AIDAO
    AIWorkflow --> GeminiAI
    AIDAO --> SupabaseClient
    AIWorkflow --> StorageClient
    StorageClient --> CloudStorage
    AIDAO --> AISuggestion
```

**Figure 4.5**: Package Diagram for AI Hairstyle Subsystem showing integration with external AI services.

---

### 4.4 Logical View - Class Diagrams

#### Class Diagram: Authentication Subsystem

```mermaid
classDiagram
    class AuthScreen {
        -emailField: TextInput
        -passwordField: TextInput
        -nameField: TextInput
        -isSignUp: boolean
        +renderSignInForm()
        +renderSignUpForm()
        +handleSignIn()
        +handleSignUp()
        +toggleMode()
        +showError(message)
    }
    
    class RoleSelectionScreen {
        -selectedRole: string
        +displayRoleOptions()
        +handleRoleSelection(role)
        +navigateToDashboard()
    }
    
    class AuthenticationService {
        -supabase: SupabaseClient
        -inputValidator: InputValidator
        +getCurrentUserSession(): Promise~Session~
        +signIn(email, password): Promise~AuthResult~
        +signUp(email, password, fullName): Promise~AuthResult~
        +signOut(): Promise~void~
        -hashPassword(password): string
        -verifyPassword(plain, hash): boolean
    }
    
    class InputValidator {
        +validateEmail(email): boolean
        +validatePassword(password): boolean
        +validateName(name): boolean
        +checkPasswordStrength(password): number
        +getValidationRules(): ValidationRules
    }
    
    class UserAPI {
        -supabaseClient: SupabaseClient
        +getUserProfile(userId): Promise~UserProfile~
        +createUserProfile(profile): Promise~void~
        +updateUserRole(userId, role): Promise~void~
        +checkProfileExists(userId): Promise~boolean~
    }
    
    class User {
        -id: string
        -email: string
        -role: string
        -name: string
        -createdAt: Date
        -lastLogin: Date
        +getId(): string
        +getEmail(): string
        +getRole(): string
        +getName(): string
        +isBarber(): boolean
        +isCustomer(): boolean
    }
    
    AuthScreen --> AuthenticationService
    RoleSelectionScreen --> AuthenticationService
    AuthenticationService --> InputValidator
    AuthenticationService --> UserAPI
    UserAPI --> User
```

**Figure 4.6**: Detailed Class Diagram for Authentication Subsystem with attributes and methods.

---

#### Class Diagram: Appointment Management Subsystem

```mermaid
classDiagram
    class BookAppointmentScreen {
        -selectedBarber: Barber
        -selectedServices: Service[]
        -selectedDate: Date
        -selectedTime: string
        -notes: string
        +displayServiceSelection()
        +displayDateTimePicker()
        +handleServiceToggle(service)
        +handleBooking()
        +calculateTotalPrice(): number
        +showConfirmation()
    }
    
    class AppointmentListScreen {
        -appointments: Appointment[]
        -filter: string
        -userRole: string
        +fetchAppointments()
        +filterAppointments(status)
        +refreshList()
        +renderAppointmentCard(appointment)
    }
    
    class BookingService {
        -appointmentDAO: AppointmentAPI
        -bookingValidator: BookingValidator
        -notificationMgr: NotificationManager
        +createAppointment(data): Promise~Appointment~
        +getCustomerAppointments(customerId): Promise~Appointment[]~
        +getBarberAppointments(barberId): Promise~Appointment[]~
        +cancelAppointment(appointmentId): Promise~void~
        +acceptAppointment(appointmentId): Promise~void~
        +rejectAppointment(appointmentId, reason): Promise~void~
        +completeAppointment(appointmentId): Promise~void~
    }
    
    class BookingValidator {
        +validateServices(services): boolean
        +validateDateTime(date, time): boolean
        +checkTimeSlotAvailability(barberId, startTime): boolean
        +validateNotes(notes): boolean
        +isAppointmentInFuture(dateTime): boolean
    }
    
    class AppointmentAPI {
        -supabaseClient: SupabaseClient
        +createAppointment(customerId, barberId, startTime, services): Promise~Appointment~
        +readAllAppointments(): Promise~Appointment[]~
        +readCustomerAppointments(customerId): Promise~Appointment[]~
        +readBarberAppointments(barberId): Promise~Appointment[]~
        +updateAppointmentStatus(id, status): Promise~void~
        +deleteAppointment(id): Promise~void~
        +checkTimeSlotConflict(barberId, startTime): Promise~boolean~
    }
    
    class Appointment {
        -id: string
        -customerId: string
        -barberId: string
        -startTime: Date
        -endTime: Date
        -services: JSON
        -status: string
        -notes: string
        -createdAt: Date
        +getId(): string
        +getStatus(): string
        +isRequested(): boolean
        +isConfirmed(): boolean
        +isCompleted(): boolean
        +isCancelled(): boolean
        +updateStatus(newStatus)
        +getTotalDuration(): number
        +getTotalPrice(): number
    }
    
    BookAppointmentScreen --> BookingService
    AppointmentListScreen --> BookingService
    BookingService --> BookingValidator
    BookingService --> AppointmentAPI
    AppointmentAPI --> Appointment
```

**Figure 4.7**: Detailed Class Diagram for Appointment Management Subsystem.

---

#### Class Diagram: AI Hairstyle Subsystem

```mermaid
classDiagram
    class AITryoutScreen {
        -selectedImage: string
        -selectedPreferences: string[]
        +handleTakePhoto()
        +handleUploadPhoto()
        +handleGenerateHairstyle()
        +displayPhotoPreview()
        +renderStyleOptions()
        +navigateToProcessing()
    }
    
    class AIProcessingScreen {
        -processingStatus: string
        -progress: number
        +displayLoadingAnimation()
        +updateProgress(percent)
        +showProcessingSteps()
    }
    
    class AIResultsScreen {
        -suggestions: HairstyleSuggestion[]
        -photoUrl: string
        +displaySuggestions()
        +handleSuggestionSelect(suggestion)
        +handleFindBarbers()
        +handleSaveResult()
        +handleShare()
    }
    
    class AIWorkflowService {
        -geminiService: GeminiAIService
        -aiSuggestionDAO: AIsuggestionDAO
        -storageClient: StorageClient
        +generateHairstyle(photo, preferences, customerId): Promise~Suggestions~
        +uploadPhoto(photo): Promise~string~
        +saveSuggestion(data): Promise~void~
        +getSuggestionHistory(customerId): Promise~AISuggestion[]~
        -processAIResponse(response): Suggestions
    }
    
    class GeminiAIService {
        -apiKey: string
        -endpoint: string
        +analyzePhoto(photoUrl, preferences): Promise~AIResponse~
        +detectFaceShape(photoUrl): Promise~string~
        +generateSuggestions(faceShape, preferences): Promise~Hairstyle[]~
        -buildPrompt(faceShape, preferences): string
        -parseResponse(rawResponse): AIResponse
    }
    
    class AIsuggestionDAO {
        -supabaseClient: SupabaseClient
        +saveSuggestion(customerId, photoUrl, suggestions): Promise~string~
        +getSuggestionById(id): Promise~AISuggestion~
        +getCustomerSuggestions(customerId): Promise~AISuggestion[]~
        +deleteSuggestion(id): Promise~void~
    }
    
    class AIHairstyleSuggestion {
        -id: string
        -customerId: string
        -photoUrl: string
        -faceShape: string
        -suggestions: JSON
        -createdAt: Date
        +getId(): string
        +getSuggestions(): Hairstyle[]
        +getFaceShape(): string
        +getPhotoUrl(): string
        +getCreatedDate(): Date
    }
    
    AITryoutScreen --> AIWorkflowService
    AIProcessingScreen --> AIWorkflowService
    AIResultsScreen --> AIWorkflowService
    AIWorkflowService --> GeminiAIService
    AIWorkflowService --> AIsuggestionDAO
    AIsuggestionDAO --> AIHairstyleSuggestion
```

**Figure 4.8**: Detailed Class Diagram for AI Hairstyle Subsystem showing integration with Gemini AI.

---

### 4.5 Process View - Runtime Sequence Diagrams

#### Runtime Sequence: Customer Discovers and Books Barber

```mermaid
sequenceDiagram
    actor Customer
    participant UI as Discover UI
    participant Search as Search Workflow
    participant Location as Location Service
    participant BarberDAO as Barber API
    participant DB as Database
    participant BookingUI as Booking UI
    participant BookingWF as Booking Workflow
    participant ApptDAO as Appointment API
    
    Customer->>UI: Open Discover Tab
    UI->>Location: requestLocationPermission()
    Location-->>UI: permissionGranted
    
    UI->>Location: getCurrentLocation()
    Location-->>UI: coordinates(lat, lng)
    
    UI->>Search: findNearbyBarbers(lat, lng, radius)
    Search->>BarberDAO: searchByLocation(lat, lng, radius)
    BarberDAO->>DB: SELECT * FROM barbers WHERE...
    DB-->>BarberDAO: barbersList
    BarberDAO-->>Search: barbers[]
    Search-->>UI: displayBarbers(barbers)
    
    Customer->>UI: Select barber
    UI->>Search: getBarberDetails(barberId)
    Search->>BarberDAO: findById(barberId)
    BarberDAO->>DB: SELECT * FROM barbers WHERE id=?
    DB-->>BarberDAO: barberData
    BarberDAO-->>Search: barber
    Search-->>UI: displayBarberProfile(barber)
    
    Customer->>UI: Click Book Appointment
    UI->>BookingUI: navigate(barberId)
    Customer->>BookingUI: Select services and time
    Customer->>BookingUI: Click Book
    BookingUI->>BookingWF: createAppointment(data)
    BookingWF->>ApptDAO: insert(appointment)
    ApptDAO->>DB: INSERT INTO appointments
    DB-->>ApptDAO: appointmentId
    ApptDAO-->>BookingWF: created
    BookingWF-->>BookingUI: success
    BookingUI-->>Customer: Show confirmation
```

**Figure 4.9**: Runtime Sequence Diagram showing end-to-end flow from discovering barbers to booking an appointment.

---

### 4.6 Physical/Deployment View

```mermaid
graph TB
    subgraph "Client Tier - Mobile Devices"
        subgraph "iOS Devices"
            iOS[React Native App<br/>Expo Go / Standalone]
        end
        
        subgraph "Android Devices"
            Android[React Native App<br/>Expo Go / APK]
        end
        
        subgraph "Web Browsers"
            WebApp[Progressive Web App<br/>Chrome/Safari/Firefox]
        end
    end
    
    subgraph "Backend Services - Cloud"
        subgraph "Supabase Platform"
            Auth[Supabase Auth Service]
            DBMS[(PostgreSQL Database)]
            Storage[Cloud Storage<br/>Images & Files]
            Realtime[Realtime Subscriptions]
        end
        
        subgraph "Google Cloud"
            GeminiAPI[Gemini AI API<br/>Vision & Text Generation]
        end
        
        subgraph "Expo Services"
            ExpoNotif[Expo Push Notifications]
            ExpoOTA[Expo OTA Updates]
        end
    end
    
    subgraph "External Services"
        Maps[Location Services<br/>GPS/Maps API]
    end
    
    iOS -.->|HTTPS/REST API| Auth
    Android -.->|HTTPS/REST API| Auth
    WebApp -.->|HTTPS/REST API| Auth
    
    iOS -.->|WebSocket| Realtime
    Android -.->|WebSocket| Realtime
    
    Auth -->|OAuth| DBMS
    Auth -->|Session Management| Storage
    
    iOS -.->|Image Upload| Storage
    Android -.->|Image Upload| Storage
    
    iOS -.->|AI Requests| GeminiAPI
    Android -.->|AI Requests| GeminiAPI
    
    iOS -.->|Push Tokens| ExpoNotif
    Android -.->|Push Tokens| ExpoNotif
    
    iOS -.->|Location| Maps
    Android -.->|Location| Maps
    
    ExpoNotif -->|Delivery Status| DBMS
```

**Figure 4.10**: Deployment Diagram for BarberMatch showing mobile client tier, cloud backend services (Supabase, Google Cloud, Expo), and external service integrations.

---

## Summary of All Diagrams for BarberMatch

### Requirements Analysis (Chapter 2)
1. **Use Case Diagram** - Complete system with Customer, Barber, Guest, and AI actors
2. **Domain Model** - 9 entities with relationships (User, Barber, Customer, Appointment, Service, etc.)
3. **State Machine Diagrams** - Appointment lifecycle (2 diagrams)
4. **Activity Diagrams** - 4 user stories (Sign Up, Book Appointment, AI Hairstyle, Accept Appointment)
5. **System Sequence Diagrams** - 5 scenarios (Sign Up, Role Selection, Booking, AI Hairstyle, Accept)

### Architectural Design (Chapter 4)
6. **Architecture Diagram** - 3-layer architecture (Presentation, Business Logic, Data Access)
7. **Overall Package Diagram** - 6 subsystems
8. **Individual Package Diagrams** - 3 subsystems (Auth, Appointments, AI Hairstyle)
9. **Detailed Class Diagrams** - 3 subsystems with full attributes and methods
10. **Runtime Sequence Diagram** - End-to-end booking flow
11. **Deployment Diagram** - Mobile app deployment with cloud services

> [!TIP]
> **How to Use These Diagrams in Your SECJ2203 Submission**:
> 1. Copy the Mermaid code blocks into your documentation tool (supports Mermaid rendering)
> 2. Update figure numbers to match your document structure
> 3. Add additional user stories/scenarios as needed (follow the same pattern)
> 4. Ensure consistency in naming across all diagrams

> [!IMPORTANT]
> **Key Features Covered**:
> - **Authentication**: Sign Up, Sign In, Role Selection
> - **Appointments**: Book, View, Cancel, Reschedule, Accept, Reject, Complete
> - **Barber Discovery**: Location-based search, View profiles, Favorites
> - **AI Hairstyle**: Photo upload, Face analysis, Style suggestions
> - **Service Management**: Barber manages services and pricing
> - **Profile Management**: Customer and Barber profiles

> [!WARNING]
> **Consistency Checklist**:
> - ✅ Entity names match across Domain Model, Class Diagrams, and Sequence Diagrams
> - ✅ Use Case IDs (UC001-UC020) are unique and traceable
> - ✅ Sequence Diagram IDs (SD001, SD003, SD007, SD011, SD017) link to User Stories
> - ✅ Package/Subsystem names consistent across architectural views
> - ✅ Actor names (Customer, Barber, Guest, AI System) consistent throughout
