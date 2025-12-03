import { supabase } from '../lib/supabase';

/**
 * Creates a new appointment in the database.
 * 
 * @param customerId - UUID of the customer (must exist in public.users)
 * @param barberId - UUID of the barber (must exist in public.barbers)
 * @param startTime - ISO 8601 timestamp string for the appointment start
 * @param services - JSON object representing selected services
 * @returns The created appointment object
 */
export async function createAppointment(
    customerId: string,
    barberId: string,
    startTime: string,
    services: object
) {
    // 1. Parameter Validation
    if (!customerId) throw new Error("Missing required parameter: customerId");
    if (!barberId) throw new Error("Missing required parameter: barberId");
    if (!startTime) throw new Error("Missing required parameter: startTime");
    if (!services) throw new Error("Missing required parameter: services");

    try {
        // 2. Supabase Insert Call
        const { data, error } = await supabase
            .from('appointments')
            .insert({
                customer_id: customerId,
                barber_id: barberId,
                start_time: startTime,
                services: services,
                status: 'requested' // Explicitly setting default, though optional
            })
            .select()
            .single(); // We expect a single inserted row

        // 3. Error Handling
        if (error) {
            console.error("Supabase insert error:", error);
            throw new Error(`Failed to create appointment: ${error.message}`);
        }

        if (!data) {
            throw new Error("Appointment created but no data returned.");
        }

        // 4. Return the inserted object
        return data;

    } catch (err: any) {
        // Re-throw with clean message if it's not already one of our errors
        if (err.message && err.message.startsWith("Failed to")) {
            throw err;
        }
        throw new Error(`Unexpected error creating appointment: ${err.message || err}`);
    }
}


(async () => {
    try {
        const newAppointment = await createAppointment(
            "63172199-3389-4047-99a8-cfe2bf9fe32e", // Customer: LAI SHI NI
            "b14c4580-6b15-4fb6-b015-52a2c11eb8df", // Barber: Spark image
            "2025-12-04T10:00:00Z",                 // Tomorrow 10 AM
            [
                {
                    "id": "451a431f-dee8-4cca-9b4b-e1da6aa7edd3",
                    "name": "Cutting hair",
                    "price": "20",
                    "duration": 2
                }
            ]
        );
        console.log("Appointment created successfully:", newAppointment);
    } catch (error) {
        console.error("Error:", error);
    }
})();

/**
 * Fetches all appointment records from the database.
 * 
 * @returns Object containing data and error
 */
export async function readAllAppointments() {
    try {
        // SELECT * FROM appointments
        const { data, error } = await supabase
            .from('appointments')
            .select('*');

        if (error) {
            console.error("Supabase select error:", error);
            return { data: null, error };
        }

        return { data, error: null };

    } catch (err) {
        console.error("Unexpected error fetching appointments:", err);
        return { data: null, error: err };
    }
}


/**
 * Fetches appointments for a specific customer.
 * Uses a mock ID if no userId is provided (for testing).
 * 
 * @param userId - Optional UUID of the customer
 * @returns Object containing data and error
 */
export async function readCustomerAppointments(userId?: string) {
    const MOCK_USER_ID = "63172199-3389-4047-99a8-cfe2bf9fe32e";
    const targetId = userId || MOCK_USER_ID;

    if (!targetId) {
        return { data: null, error: new Error("No user ID provided") };
    }

    try {
        const { data, error } = await supabase
            .from('appointments')
            .select('*')
            .eq('customer_id', targetId);

        if (error) {
            console.error("Supabase select error:", error);
            return { data: null, error };
        }

        return { data, error: null };

    } catch (err) {
        console.error("Unexpected error fetching customer appointments:", err);
        return { data: null, error: err };
    }
}


