import type { Node, Edge } from '@xyflow/react';

export const mockWorkflows = [
  { id: 'wf-1', name: 'Lead nuevo desde formulario', status: 'draft' },
  { id: 'wf-2', name: 'Seguimiento de oportunidad', status: 'draft' },
  { id: 'wf-3', name: 'Recordatorio de agenda', status: 'published' },
  { id: 'wf-4', name: 'Reactivación de cliente', status: 'draft' },
];

export const initialNodes: Node[] = [
  {
    id: '1', type: 'trigger', position: { x: 360, y: 0 },
    data: { title: 'Formulario enviado', subtitle: 'Se activa cuando un lead completa el formulario', icon: '📥', status: 'configured', nodeType: 'Trigger' },
  },
  {
    id: '2', type: 'action', position: { x: 360, y: 130 },
    data: { title: 'Crear contacto', subtitle: 'Crea un nuevo contacto en el CRM', icon: '➕', status: 'configured', nodeType: 'Acción' },
  },
  {
    id: '3', type: 'action', position: { x: 360, y: 260 },
    data: { title: 'Crear oportunidad', subtitle: 'Crea una oportunidad en "Nuevo lead"', icon: '💰', status: 'configured', nodeType: 'Acción' },
  },
  {
    id: '4', type: 'action', position: { x: 360, y: 390 },
    data: { title: 'Enviar WhatsApp inicial', subtitle: 'Mensaje de bienvenida automatizado', icon: '📱', status: 'configured', nodeType: 'Acción' },
  },
  {
    id: '5', type: 'wait', position: { x: 360, y: 520 },
    data: { title: 'Esperar 15 minutos', subtitle: 'Pausa para dar tiempo a responder', icon: '⏱️', status: 'configured', nodeType: 'Espera' },
  },
  {
    id: '6', type: 'condition', position: { x: 360, y: 660 },
    data: { title: '¿Respondió?', subtitle: 'Verifica si el lead respondió al WhatsApp', icon: '❓', status: 'configured', nodeType: 'Condición' },
  },
  { id: '7', type: 'action', position: { x: 120, y: 820 },
    data: { title: 'Mover a "Contactado"', subtitle: 'Cambia etapa del lead', icon: '➡️', status: 'configured', nodeType: 'Acción' },
  },
  { id: '8', type: 'action', position: { x: 120, y: 950 },
    data: { title: 'Notificar vendedor', subtitle: 'Alerta al vendedor asignado', icon: '🔔', status: 'configured', nodeType: 'Acción' },
  },
  { id: '9', type: 'action', position: { x: 120, y: 1080 },
    data: { title: 'Crear tarea "Llamar hoy"', subtitle: 'Tarea urgente para contactar', icon: '✅', status: 'configured', nodeType: 'Acción' },
  },
  { id: '10', type: 'action', position: { x: 600, y: 820 },
    data: { title: 'Enviar email seguimiento', subtitle: 'Correo de seguimiento automático', icon: '📧', status: 'configured', nodeType: 'Acción' },
  },
  { id: '11', type: 'wait', position: { x: 600, y: 950 },
    data: { title: 'Esperar 24 horas', subtitle: 'Pausa hasta el próximo paso', icon: '⏱️', status: 'configured', nodeType: 'Espera' },
  },
  { id: '12', type: 'action', position: { x: 600, y: 1080 },
    data: { title: 'Crear tarea "Llamar mañana"', subtitle: 'Tarea para seguimiento posterior', icon: '✅', status: 'pending', nodeType: 'Acción' },
  },
  {
    id: '13', type: 'condition', position: { x: 360, y: 1240 },
    data: { title: '¿Agendó llamada?', subtitle: 'Verifica si agendó una llamada de ventas', icon: '📅', status: 'pending', nodeType: 'Condición' },
  },
  { id: '14', type: 'action', position: { x: 120, y: 1400 },
    data: { title: 'Mover a "Agendado"', subtitle: 'Cambia etapa a Agendado', icon: '➡️', status: 'pending', nodeType: 'Acción' },
  },
  { id: '15', type: 'action', position: { x: 120, y: 1530 },
    data: { title: 'Crear evento calendario', subtitle: 'Evento simulado en calendario', icon: '📅', status: 'pending', nodeType: 'Acción' },
  },
  { id: '16', type: 'action', position: { x: 600, y: 1400 },
    data: { title: 'Mover a "Nutrición"', subtitle: 'Cambia etapa a Nutrición', icon: '➡️', status: 'pending', nodeType: 'Acción' },
  },
  { id: '17', type: 'action', position: { x: 600, y: 1530 },
    data: { title: 'Etiquetar "Seguimiento frío"', subtitle: 'Lead pasa a nutrición', icon: '🏷️', status: 'pending', nodeType: 'Acción' },
  },
  {
    id: '18', type: 'end', position: { x: 360, y: 1700 },
    data: { title: 'Finalizar workflow', subtitle: 'Termina la ejecución del workflow', icon: '⏹️', status: 'pending', nodeType: 'Final' },
  },
];

export const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', type: 'smoothstep', style: { stroke: '#94a3b8', strokeWidth: 2 } },
  { id: 'e2-3', source: '2', target: '3', type: 'smoothstep', style: { stroke: '#94a3b8', strokeWidth: 2 } },
  { id: 'e3-4', source: '3', target: '4', type: 'smoothstep', style: { stroke: '#94a3b8', strokeWidth: 2 } },
  { id: 'e4-5', source: '4', target: '5', type: 'smoothstep', style: { stroke: '#94a3b8', strokeWidth: 2 } },
  { id: 'e5-6', source: '5', target: '6', type: 'smoothstep', style: { stroke: '#94a3b8', strokeWidth: 2 } },
  {
    id: 'e6-7', source: '6', target: '7', type: 'smoothstep', sourceHandle: 'a',
    label: 'Sí', style: { stroke: '#10b981', strokeWidth: 2 },
    labelStyle: { fill: '#10b981', fontWeight: 700, fontSize: 12 },
  },
  {
    id: 'e6-10', source: '6', target: '10', type: 'smoothstep', sourceHandle: 'b',
    label: 'No', style: { stroke: '#ef4444', strokeWidth: 2 },
    labelStyle: { fill: '#ef4444', fontWeight: 700, fontSize: 12 },
  },
  { id: 'e7-8', source: '7', target: '8', type: 'smoothstep', style: { stroke: '#94a3b8', strokeWidth: 2 } },
  { id: 'e8-9', source: '8', target: '9', type: 'smoothstep', style: { stroke: '#94a3b8', strokeWidth: 2 } },
  { id: 'e10-11', source: '10', target: '11', type: 'smoothstep', style: { stroke: '#94a3b8', strokeWidth: 2 } },
  { id: 'e11-12', source: '11', target: '12', type: 'smoothstep', style: { stroke: '#94a3b8', strokeWidth: 2 } },
  { id: 'e9-13', source: '9', target: '13', type: 'smoothstep', style: { stroke: '#94a3b8', strokeWidth: 2, strokeDasharray: '5 5' } },
  { id: 'e12-13', source: '12', target: '13', type: 'smoothstep', style: { stroke: '#94a3b8', strokeWidth: 2, strokeDasharray: '5 5' } },
  {
    id: 'e13-14', source: '13', target: '14', type: 'smoothstep', sourceHandle: 'a',
    label: 'Sí', style: { stroke: '#10b981', strokeWidth: 2 },
    labelStyle: { fill: '#10b981', fontWeight: 700, fontSize: 12 },
  },
  {
    id: 'e13-16', source: '13', target: '16', type: 'smoothstep', sourceHandle: 'b',
    label: 'No', style: { stroke: '#ef4444', strokeWidth: 2 },
    labelStyle: { fill: '#ef4444', fontWeight: 700, fontSize: 12 },
  },
  { id: 'e14-15', source: '14', target: '15', type: 'smoothstep', style: { stroke: '#94a3b8', strokeWidth: 2 } },
  { id: 'e16-17', source: '16', target: '17', type: 'smoothstep', style: { stroke: '#94a3b8', strokeWidth: 2 } },
  { id: 'e15-18', source: '15', target: '18', type: 'smoothstep', style: { stroke: '#94a3b8', strokeWidth: 2, strokeDasharray: '5 5' } },
  { id: 'e17-18', source: '17', target: '18', type: 'smoothstep', style: { stroke: '#94a3b8', strokeWidth: 2, strokeDasharray: '5 5' } },
];

export const nodeLibrary = {
  triggers: [
    { icon: '📥', title: 'Formulario enviado', desc: 'Se activa con un formulario' },
    { icon: '👤', title: 'Lead creado', desc: 'Al crear un lead en CRM' },
    { icon: '📅', title: 'Cita agendada', desc: 'Cuando se agenda una cita' },
    { icon: '💬', title: 'Cliente respondió', desc: 'El cliente responde' },
    { icon: '🔄', title: 'Pipeline cambiada', desc: 'Cambio de etapa' },
  ],
  actions: [
    { icon: '➕', title: 'Crear contacto', desc: 'Nuevo contacto en CRM' },
    { icon: '💰', title: 'Crear oportunidad', desc: 'Oportunidad en pipeline' },
    { icon: '📱', title: 'Enviar WhatsApp', desc: 'Mensaje automatizado' },
    { icon: '📧', title: 'Enviar email', desc: 'Correo electrónico' },
    { icon: '✅', title: 'Crear tarea', desc: 'Tarea para vendedor' },
    { icon: '➡️', title: 'Mover etapa', desc: 'Cambiar etapa del pipeline' },
    { icon: '🏷️', title: 'Agregar etiqueta', desc: 'Etiquetar contacto' },
    { icon: '🔔', title: 'Notificar vendedor', desc: 'Alerta al equipo' },
  ],
  logic: [
    { icon: '⏱️', title: 'Esperar', desc: 'Pausar por tiempo' },
    { icon: '🔀', title: 'Condición If/Else', desc: 'Bifurcar flujo' },
    { icon: '✓', title: 'Validar respuesta', desc: 'Validar contestación' },
    { icon: '📊', title: 'Lead scoring', desc: 'Puntuar lead' },
    { icon: '⏹️', title: 'Finalizar', desc: 'Terminar workflow' },
  ],
};

export const mockPipeline = {
  stages: ['Nuevo lead', 'Contactado', 'Agendado', 'Propuesta enviada', 'Ganado', 'Perdido', 'Nutrición'],
  opportunities: [
    { id: 1, name: 'Juan Pérez', source: 'Meta Ads', value: 300000, stage: 'Nuevo lead', agent: 'Carlos M.', next: 'Contactar vía WhatsApp' },
    { id: 2, name: 'Camila Soto', source: 'Landing Web', value: 180000, stage: 'Nuevo lead', agent: 'Ana R.', next: 'Enviar propuesta' },
    { id: 3, name: 'Empresa Demo SPA', source: 'Referido', value: 750000, stage: 'Contactado', agent: 'Carlos M.', next: 'Agendar reunión' },
    { id: 4, name: 'María González', source: 'Google Ads', value: 420000, stage: 'Agendado', agent: 'Ana R.', next: 'Realizar llamada' },
    { id: 5, name: 'Pedro Ramírez', source: 'LinkedIn', value: 560000, stage: 'Propuesta enviada', agent: 'Luis T.', next: 'Seguimiento propuesta' },
    { id: 6, name: 'Tech Solutions Ltda', source: 'Meta Ads', value: 1200000, stage: 'Ganado', agent: 'Carlos M.', next: 'Programar entrega' },
    { id: 7, name: 'Roberto Díaz', source: 'Email', value: 250000, stage: 'Perdido', agent: 'Ana R.', next: 'Reintentar en 30 días' },
    { id: 8, name: 'Andrea Vega', source: 'Landing Web', value: 320000, stage: 'Nutrición', agent: 'Luis T.', next: 'Enviar contenido educativo' },
  ],
};

export const mockTimeline = [
  { time: 'Hace 2 horas', type: 'lead', icon: '👤', title: 'Lead creado', desc: 'Juan Pérez completó el formulario de contacto' },
  { time: 'Hace 1 hora', type: 'whatsapp', icon: '📱', title: 'WhatsApp enviado', desc: 'Mensaje de bienvenida enviado correctamente' },
  { time: 'Hace 45 min', type: 'email', icon: '📧', title: 'Email abierto', desc: 'El lead abrió el correo de seguimiento' },
  { time: 'Hace 30 min', type: 'task', icon: '✅', title: 'Tarea creada', desc: 'Llamar a Juan Pérez para agendar reunión' },
  { time: 'Hace 20 min', type: 'stage', icon: '🔄', title: 'Etapa actualizada', desc: 'Movido de "Nuevo lead" a "Contactado"' },
  { time: 'Hace 5 min', type: 'calendar', icon: '📅', title: 'Cita agendada', desc: 'Reunión agendada para mañana a las 10:00' },
];

export const mockLogs = [
  { date: '07/07/2026 10:12:00', event: 'Workflow iniciado', result: 'Trigger ejecutado: Formulario enviado', duration: '120ms', status: 'OK' },
  { date: '07/07/2026 10:12:01', event: 'Contacto creado', result: 'Contacto #128 creado en CRM', duration: '350ms', status: 'OK' },
  { date: '07/07/2026 10:12:01', event: 'Oportunidad creada', result: 'Oportunidad #64 en pipeline', duration: '280ms', status: 'OK' },
  { date: '07/07/2026 10:12:02', event: 'WhatsApp enviado', result: 'Mensaje enviado a +56 9 XXXX XXXX', duration: '1.2s', status: 'OK' },
  { date: '07/07/2026 10:12:02', event: 'Espera iniciada', result: 'Esperando 15 minutos...', duration: '-', status: '⏳' },
  { date: '07/07/2026 10:27:02', event: 'Condición evaluada', result: '¿Respondió? → No', duration: '40ms', status: 'OK' },
  { date: '07/07/2026 10:27:03', event: 'Email enviado', result: 'Email de seguimiento enviado', duration: '800ms', status: 'OK' },
  { date: '07/07/2026 10:27:03', event: 'Espera iniciada', result: 'Esperando 24 horas...', duration: '-', status: '⏳' },
];

export const mockMetrics = {
  leadsCaptured: { value: 128, change: '+12%' },
  responseRate: { value: '42%', change: '+5%' },
  appointmentsScheduled: { value: 31, change: '+8%' },
  opportunitiesWon: { value: 12, change: '+3%' },
  pipelineValue: { value: '$4.800.000', change: '+$320.000' },
};

export const nodeConfigs: Record<string, {
  title: string; type: string; fields: { label: string; value: string }[];
  buttons: { label: string; disabled?: boolean }[];
  variables?: string[];
}> = {
  '1': {
    title: 'Formulario enviado', type: 'Trigger',
    fields: [
      { label: 'Formulario', value: 'Formulario de contacto principal' },
      { label: 'Campos', value: 'Nombre, Teléfono, Email, Servicio' },
      { label: 'Integración', value: 'Simulado' },
    ],
    buttons: [{ label: 'Editar formulario' }, { label: 'Probar trigger', disabled: true }],
  },
  '2': {
    title: 'Crear contacto', type: 'Acción',
    fields: [
      { label: 'Lista destino', value: 'Lead - Web' },
      { label: 'Campos mapeados', value: 'Nombre, Teléfono, Email' },
      { label: 'Estado', value: 'Configurado' },
    ],
    buttons: [{ label: 'Editar mapeo' }, { label: 'Probar acción', disabled: true }],
  },
  '3': {
    title: 'Crear oportunidad', type: 'Acción',
    fields: [
      { label: 'Pipeline', value: 'Ventas' },
      { label: 'Etapa inicial', value: 'Nuevo lead' },
      { label: 'Valor estimado', value: 'Por definir' },
    ],
    buttons: [{ label: 'Editar oportunidad' }, { label: 'Probar acción', disabled: true }],
  },
  '4': {
    title: 'Enviar WhatsApp inicial', type: 'Acción',
    fields: [
      { label: 'Canal', value: 'WhatsApp' },
      { label: 'Plantilla', value: 'Hola {{nombre}}, vimos tu solicitud por {{servicio_interes}}. ¿Quieres agendar una llamada?' },
      { label: 'Variables usadas', value: 'nombre, servicio_interes, telefono' },
      { label: 'Estado integración', value: 'Simulado' },
      { label: 'Última prueba', value: 'No ejecutado' },
    ],
    buttons: [{ label: 'Editar mensaje' }, { label: 'Probar acción', disabled: true }],
    variables: ['{{nombre}}', '{{telefono}}', '{{email}}', '{{servicio_interes}}', '{{origen}}', '{{fecha_agendada}}'],
  },
  '5': {
    title: 'Esperar 15 minutos', type: 'Espera',
    fields: [
      { label: 'Tiempo', value: '15 minutos' },
      { label: 'Tolerancia', value: '5 minutos' },
      { label: 'Estado', value: 'Configurado' },
    ],
    buttons: [{ label: 'Editar tiempo' }],
  },
  '6': {
    title: '¿Respondió?', type: 'Condición',
    fields: [
      { label: 'Variable', value: 'respuesta_cliente' },
      { label: 'Condición', value: 'respuesta_cliente ≠ null' },
      { label: 'Rama Sí', value: 'Cliente respondió' },
      { label: 'Rama No', value: 'Sin respuesta' },
    ],
    buttons: [{ label: 'Editar condición' }],
  },
  '7': {
    title: 'Mover a "Contactado"', type: 'Acción',
    fields: [
      { label: 'Etapa destino', value: 'Contactado' },
      { label: 'Pipeline', value: 'Ventas' },
    ],
    buttons: [{ label: 'Editar etapa' }],
  },
  '10': {
    title: 'Enviar email seguimiento', type: 'Acción',
    fields: [
      { label: 'Plantilla', value: 'Hola {{nombre}}, te escribimos porque...' },
      { label: 'Asunto', value: 'Seguimiento de tu solicitud' },
      { label: 'Estado', value: 'Configurado' },
    ],
    buttons: [{ label: 'Editar email' }, { label: 'Probar acción', disabled: true }],
  },
  '13': {
    title: '¿Agendó llamada?', type: 'Condición',
    fields: [
      { label: 'Variable', value: 'fecha_agendada' },
      { label: 'Condición', value: 'fecha_agendada ≠ null' },
      { label: 'Rama Sí', value: 'Agendó llamada' },
      { label: 'Rama No', value: 'No agendó' },
    ],
    buttons: [{ label: 'Editar condición' }],
  },
  '18': {
    title: 'Finalizar workflow', type: 'Final',
    fields: [
      { label: 'Mensaje final', value: 'Workflow completado' },
      { label: 'Acción posterior', value: 'Ninguna' },
    ],
    buttons: [{ label: 'Ver resumen' }],
  },
};
