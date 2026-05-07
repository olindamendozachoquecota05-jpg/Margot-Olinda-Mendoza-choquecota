/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Candidate, Question } from './types';

export const CANDIDATES: Candidate[] = [
  {
    id: 'roberto-sanchez',
    name: 'ROBERTO SÁNCHEZ',
    party: 'JUNTOS POR EL PERÚ',
    profession: 'Psicólogo / Político',
    influence: 'Ha tenido mayor presencia en sectores populares, organizaciones sociales y espacios políticos de izquierda.',
    ideology: 'Se ubica en la izquierda. Defiende un modelo con mayor participación del Estado en la economía, propone cambios estructurales como una nueva Constitución y promueve políticas orientadas a la justicia social.',
    experience: 'Fue congresista de la República y también ministro de Comercio Exterior y Turismo, lo que le permitió adquirir experiencia tanto en el ámbito legislativo como en la gestión pública.',
    biography: 'Roberto Helbert Sánchez Palomino nació el 3 de febrero de 1969 en Huaral, Lima. Inició su carrera profesional como psicólogo y posteriormente ingresó a la política. Fue alcalde distrital de Punta Hermosa, congresista de la República para el periodo 2021–2026 y ministro de Comercio Exterior y Turismo durante el gobierno de Pedro Castillo entre 2021 y 2022.',
    image: '/src/assets/images/regenerated_image_1778172985481.png',
    partyImage: '/src/assets/images/regenerated_image_1778169814821.png',
    color: '#10B981',
    secondaryColor: '#E7F8F2',
    proposals: {
      economy: [
        'Mayor intervención del Estado en sectores estratégicos (minería, energía)',
        'Promover una economía más redistributiva',
        'Apoyar a pequeñas y medianas empresas (PYMES)',
        'Reducir desigualdades económicas'
      ],
      security: [
        'Fomentar empleo digno',
        'Impulsar el desarrollo regional (descentralización)',
        'Reactivar sectores como turismo y comercio'
      ],
      health: [
        'Mejora de infraestructura hospitalaria',
        'Acceso a medicamentos a menor costo',
        'Fortalecimiento del sistema público de salud',
        'Programas de atención en zonas rurales'
      ],
      education: [
        'Fortalecer la educación pública gratuita en todos los niveles',
        'Mejorar la formación y condiciones laborales de los docentes',
        'Reducir brechas entre zonas urbanas y rurales',
        'Promover una educación con enfoque inclusivo y accesible'
      ]
    },
    history: [
      {
        title: 'Congresista de la República',
        period: '2021–2022',
        description: 'Participó en la elaboración de leyes y debates políticos, representando a su bancada de Juntos por el Perú en el Congreso.'
      },
      {
        title: 'Ministro de Comercio Exterior y Turismo (MINCETUR)',
        description: 'Encargado de promover el turismo y las exportaciones del país.'
      }
    ],
    controversies: [
      {
        title: 'Investigaciones Fiscales',
        description: '(apropiación de fondos públicos), recortes de sueldos a personal de su despacho cuando fue ministro y favorecimiento a la minería ilegal.'
      },
      {
        title: 'Uso de Fondos Públicos',
        description: 'Un informe de control reveló el uso de la "caja chica" del ministerio para gastos personales que fueron registrados como reuniones de trabajo.'
      },
      {
        title: 'Contrataciones Irregulares',
        description: 'Se le acusa de contratar a allegados partidarios mediante el Fondo de Apoyo Gerencial con sueldos de hasta 15,000 soles sin concursos públicos.'
      },
      {
        title: 'Omisión de información en su hoja de vida',
        description: 'Se le acusa de no declarar una sentencia por falsedad ideológica ante el Jurado Nacional de Elecciones.'
      }
    ]
  },
  {
    id: 'keiko-fujimori',
    name: 'KEIKO FUJIMORI',
    party: 'FUERZA POPULAR',
    profession: 'Administradora / Política',
    influence: 'Se vincula principalmente a la derecha conservadora, el neoliberalismo económico y al legado político de su padre, el fujimorismo, promoviendo hoy una agenda enfocada en el "orden" y la seguridad.',
    ideology: 'Se define como fujimorismo, una corriente de derecha conservadora que combina el libre mercado (neoliberalismo) con un enfoque de "mano dura" en seguridad y valores sociales tradicionales.',
    experience: 'Se resume en tres décadas de actividad política continua, destacando su rol como Primera Dama, congresista y lideresa de la organización partidaria con mayor presencia nacional en el Perú.',
    biography: 'Keiko Fujimori nació el 25 de mayo de 1975 en Lima, Perú. Es hija del expresidente Alberto Fujimori y de Susana Higuchi. Ingresó a la política desde joven y en 1994 asumió el rol de primera dama tras la separación de sus padres. Fue congresista de la República entre 2006 y 2011 y fundadora de Fuerza Popular en 2009. Ha postulado varias veces a la presidencia del Perú y en 2026 realiza su cuarto intento presidencial.',
    image: '/src/assets/images/input_file_0.png',
    partyImage: '/src/assets/images/regenerated_image_1778169815457.png',
    color: '#f39c12',
    secondaryColor: '#FEF5E7',
    proposals: {
      economy: [
        'Reducción de impuestos para pequeñas empresas (MYPES)',
        'Promoción de inversión privada nacional y extranjera',
        'Programas de reactivación económica post crisis',
        'Formalización de negocios informales'
      ],
      security: [
        'Endurecimiento de penas para delitos graves',
        'Mayor presencia policial en zonas críticas',
        'Uso de tecnología (cámaras, vigilancia)',
        'Apoyo a fuerzas del orden'
      ],
      health: [
        'Mejora de infraestructura hospitalaria',
        'Acceso a medicamentos a menor costo',
        'Fortalecimiento del sistema público de salud',
        'Programas de atención en zonas rurales'
      ],
      education: [
        'Mejora de calidad educativa',
        'Capacitación docente',
        'Acceso a tecnología en colegios',
        'Becas para estudiantes de bajos recursos'
      ]
    },
    history: [
      {
        title: 'Primera Dama del Perú',
        period: '1994–2000',
        description: 'Asumió el rol durante el gobierno de su padre, Alberto Fujimori.'
      },
      {
        title: 'Congresista de la República',
        period: '2006–2011',
        description: 'Una de las más votadas en su momento.'
      },
      {
        title: 'Candidata presidencial',
        period: '2011, 2016, 2021',
        description: 'Llegó a segunda vuelta en las tres ocasiones.'
      },
      {
        title: 'Lideresa de Fuerza Popular',
        description: 'Partido con fuerte presencia en el Congreso en distintos periodos.'
      }
    ],
    controversies: [
      {
        title: 'Caso Odebrecht / financiamiento de campañas',
        description: 'Investigaciones por presuntos aportes no declarados.'
      },
      {
        title: 'Prisión preventiva',
        period: '2018–2020',
        description: 'Estuvo detenida de manera preventiva mientras avanzaban investigaciones.'
      },
      {
        title: 'Cuestionamientos a su entorno político',
        description: 'Vínculos con figuras investigadas o polémicas.'
      },
      {
        title: 'Alta polarización política',
        description: 'Figura que divide fuertemente la opinión pública peruana.'
      }
    ]
  }
];

export const QUESTIONS: Question[] = [
  { id: 1, text: 'El Estado debería desarrollar mecanismos más activos para regularizar a mineros informales.' },
  { id: 2, text: 'La pena de muerte debería aplicarse para delitos graves como violación y sicariato.' },
  { id: 3, text: 'Las penas por delitos graves (como corrupción o crimen organizado) deberían endurecerse significativamente.' },
  { id: 4, text: 'Las Fuerzas Armadas deberían apoyar de forma permanente en la lucha contra la inseguridad ciudadana.' },
  { id: 5, text: 'Los programas sociales deberían ampliarse para beneficiar a más familias vulnerables.' },
  { id: 6, text: 'La descentralización del país debería fortalecerse dando más poder a los gobiernos regionales.' },
  { id: 7, text: 'La estabilidad económica es más importante que hacer cambios profundos en el sistema político actual.' },
  { id: 8, text: 'Las comunidades locales deberían tener mayor poder de decisión sobre proyectos que impacten su entorno natural.' },
  { id: 9, text: 'La prevención del delito (educación, empleo y programas sociales) debería ser más importante que el endurecimiento de penas.' },
  { id: 10, text: 'El Estado debería prohibir totalmente la minería en zonas ambientalmente protegidas, incluso si afecta economías locales.' },
  { id: 11, text: 'Se debe priorizar el libre mercado sobre la regulación estatal para atraer inversión extranjera.' },
  { id: 12, text: 'El Estado debe garantizar salud y educación gratuita de calidad para todos los ciudadanos.' },
  { id: 13, text: 'Se debe implementar una nueva Constitución que cambie el modelo económico del país.' },
  { id: 14, text: 'La lucha contra el terrorismo y la subversión debe ser la prioridad absoluta del gobierno.' },
  { id: 15, text: 'Es necesario promover valores tradicionales y religiosos en la educación pública.' }
];

export const PERU_REGIONS = [
  'Amazonas', 'Áncash', 'Apurímac', 'Arequipa', 'Ayacucho', 'Cajamarca', 'Callao', 'Cusco', 
  'Huancavelica', 'Huánuco', 'Ica', 'Junín', 'La Libertad', 'Lambayeque', 'Lima', 'Loreto', 
  'Madre de Dios', 'Moquegua', 'Pasco', 'Piura', 'Puno', 'San Martín', 'Tacna', 'Tumbes', 'Ucayali'
];
