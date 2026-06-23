import { Document, Page, StyleSheet, Text, View, renderToBuffer } from '@react-pdf/renderer';
import type { Appointment } from '@/types/appointment';

const styles = StyleSheet.create({
  page: { padding: 36, fontSize: 12, fontFamily: 'Helvetica', color: '#111111' },
  header: { borderBottomWidth: 2, borderBottomColor: '#A00000', paddingBottom: 16, marginBottom: 24 },
  title: { fontSize: 24, fontWeight: 700, color: '#A00000' },
  subtitle: { marginTop: 6, color: '#555555' },
  badge: { marginTop: 18, padding: 10, backgroundColor: '#F5C518', color: '#111111', fontWeight: 700 },
  row: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#eeeeee', paddingVertical: 8 },
  label: { width: 150, color: '#666666' },
  value: { flex: 1, fontWeight: 700 },
  note: { marginTop: 24, lineHeight: 1.6 }
});

function AppointmentPass({ appointment }: { appointment: Appointment }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>Minister Office Appointment Pass</Text>
          <Text style={styles.subtitle}>Tamilaga Vettri Kazhagam public appointment confirmation</Text>
          <Text style={styles.badge}>Status: {appointment.status}</Text>
        </View>
        <View style={styles.row}><Text style={styles.label}>Appointment ID</Text><Text style={styles.value}>{appointment.appointmentId}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Name</Text><Text style={styles.value}>{appointment.name}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Mobile</Text><Text style={styles.value}>{appointment.mobile}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Approved Date</Text><Text style={styles.value}>{appointment.approvedDate}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Approved Time</Text><Text style={styles.value}>{appointment.approvedTime}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Vehicle Number</Text><Text style={styles.value}>{appointment.vehicleNumber || 'Not provided'}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Visitors</Text><Text style={styles.value}>{appointment.visitorCount}</Text></View>
        <Text style={styles.note}>Please arrive 15 minutes before the scheduled time and carry a valid ID card. This pass is valid only for the approved appointment slot.</Text>
        {appointment.specialInstructions ? <Text style={styles.note}>Special Instructions: {appointment.specialInstructions}</Text> : null}
      </Page>
    </Document>
  );
}

export async function generateAppointmentPass(appointment: Appointment) {
  return renderToBuffer(<AppointmentPass appointment={appointment} />);
}
