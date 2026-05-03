import { useState } from 'react';

// Interfaz que define cada columna de la tabla
interface Columna<T> {
    cabecera: string;
    clave: keyof T;
}

// Props del componente genérico
interface DataTableProps<T> {
    datos: T[];
    columnas: Columna<T>[];
}

export function DataTable<T extends { id: string }>({ datos, columnas }: DataTableProps<T>) {
    // Partial<T> porque el usuario puede no haber rellenado todos los campos
    const [filaEditando, setFilaEditando] = useState<Partial<T> | null>(null);

    return (
        <div style={{ padding: '20px' }}>
            <table border={1} cellPadding={8} style={{ borderCollapse: 'collapse', width: '100%' }}>
                <thead>
                    <tr style={{ backgroundColor: '#203B53', color: 'white' }}>
                        {columnas.map(col => (
                            <th key={String(col.clave)}>{col.cabecera}</th>
                        ))}
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {datos.map(fila => (
                        <tr key={fila.id}>
                            {columnas.map(col => (
                                <td key={String(col.clave)}>
                                    {filaEditando && filaEditando.id === fila.id
                                        ? <input
                                            defaultValue={String(fila[col.clave])}
                                            onChange={e => setFilaEditando({
                                                ...filaEditando,
                                                [col.clave]: e.target.value
                                            })}
                                          />
                                        : String(fila[col.clave])
                                    }
                                </td>
                            ))}
                            <td>
                                {filaEditando && filaEditando.id === fila.id
                                    ? <button onClick={() => setFilaEditando(null)}>💾 Guardar</button>
                                    : <button onClick={() => setFilaEditando({ ...fila })}>✏️ Editar</button>
                                }
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}