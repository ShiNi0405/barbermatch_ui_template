import { supabase } from './supabaseClient';

export interface Appointment {
    id: string;
    customer_id: string;
    barber_id: string;
    start_time: string;
    services: object;
    status: string;
    created_at?: string;
}

/**
 * Creates a new appointment.
 */
export async function createAppointment(
    customerId: string,
    barberId: string,
    startTime: string,
    services: object
): Promise<{ data: Appointment | null; error: Error | null }> {
    try {
        const { data, error } = await supabase
            .from('appointments')
            .insert({
                customer_id: customerId,
                barber_id: barberId,
                start_time: startTime,
                services: services,
                status: 'requested'
            })
            .select()
            .single();

        if (error) throw error;

        return { data, error: null };
    } catch (error: any) {
        console.error('Error creating appointment:', error);
        return { data: null, error };
    }
}

/**
 * Fetches appointments for a specific customer.
 * Explicitly requires userId to ensure data flow is traceable.
 */
export async function readCustomerAppointments(userId: string): Promise<{ data: Appointment[] | null; error: Error | null }> {
    try {
        if (!userId) throw new Error("userId is required");

        const { data, error } = await supabase
            .from('appointments')
            .select('*')
            .eq('customer_id', userId)
            .order('start_time', { ascending: true });

        if (error) throw error;

        return { data, error: null };
    } catch (error: any) {
        console.error('Error fetching customer appointments:', error);
        return { data: null, error };
    }
}

/**
 * Updates an existing appointment.
 */
export async function updateAppointment(
    appointmentId: string,
    updates: Partial<Appointment>
): Promise<{ data: Appointment | null; error: Error | null }> {
    try {
        const { data, error } = await supabase
            .from('appointments')
            .update(updates)
            .eq('id', appointmentId)
            .select()
            .single();

        if (error) throw error;

        return { data, error: null };
    } catch (error: any) {
        console.error('Error updating appointment:', error);
        return { data: null, error };
    }
}

/**
 * Deletes an appointment.
 */
export async function deleteAppointment(
    appointmentId: string
): Promise<{ data: null; error: Error | null }> {
    try {
        const { error } = await supabase
            .from('appointments')
            .delete()
            .eq('id', appointmentId);

        if (error) throw error;

        return { data: null, error: null };
    } catch (error: any) {
        console.error('Error deleting appointment:', error);
        return { data: null, error };
    }
}
