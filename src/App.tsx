import { DataTable } from './components/DataTable';
import { calcularDiferenciaEnDias } from './utils/dateUtils';

interface Estudiante {
    id: string;
    nombreCompleto: string;
    email: string;
    carrera: string;
}

const estudiantes: Estudiante[] = [
    { id: 'EST-001', nombreCompleto: 'Ana García', email: 'ana@uni.es', carrera: 'Ingeniería' },
    { id: 'EST-002', nombreCompleto: 'Carlos López', email: 'carlos@uni.es', carrera: 'Diseño' },
    { id: 'EST-003', nombreCompleto: 'María Ruiz', email: 'maria@uni.es', carrera: 'Matemáticas' },
];

const columnas = [
    { cabecera: 'ID', clave: 'id' as const },
    { cabecera: 'Nombre', clave: 'nombreCompleto' as const },
    { cabecera: 'Email', clave: 'email' as const },
    { cabecera: 'Carrera', clave: 'carrera' as const },
];

const diasDesdeInicio = calcularDiferenciaEnDias(new Date('2026-01-01'), new Date());

function App() {
    return (
        <div style={{ fontFamily: 'sans-serif', maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
            <h1 style={{ color: '#203B53' }}>📋 Sistema de Gestión Universitaria</h1>
            <p style={{ color: '#666' }}>
                Han pasado <strong>{diasDesdeInicio} días</strong> desde el inicio del año académico.
            </p>
            <DataTable datos={estudiantes} columnas={columnas} />
        </div>
    );
}

export default App;