<!DOCTYPE html>
<html lang="es" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>La Superinteligencia en la Era de la Singularidad</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Google Fonts: Inter y Space Grotesk -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
    <!-- Font Awesome para iconos -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        display: ['Space Grotesk', 'sans-serif'],
                    },
                    colors: {
                        cyber: {
                            950: '#050814',
                            900: '#0b1026',
                            800: '#131b3a',
                            accent: '#00f0ff',
                            purple: '#8b5cf6',
                            pink: '#ec4899'
                        }
                    }
                }
            }
        }
    </script>

    <style>
        /* Estilos personalizados para efectos visuales y modo impresión PDF */
        body {
            background-color: #050814;
            color: #e2e8f0;
            overflow-x: hidden;
        }
        
        .glass-card {
            background: rgba(19, 27, 58, 0.6);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .glow-text {
            text-shadow: 0 0 25px rgba(0, 240, 255, 0.4);
        }

        /* Estilos optimizados para cuando el usuario exporte a PDF mediante Imprimir */
        @media print {
            body {
                background-color: #ffffff !important;
                color: #111827 !important;
            }
            .no-print {
                display: none !important;
            }
            .glass-card {
                background: #f8fafc !important;
                border: 1px solid #cbd5e1 !important;
                box-shadow: none !important;
                color: #1e293b !important;
                break-inside: avoid;
            }
            h1, h2, h3, p, li, span {
                color: #0f172a !important;
                text-shadow: none !important;
            }
            .print-header {
                display: block !important;
            }
        }
    </style>
</head>
<body class="antialiased selection:bg-cyan-500 selection:text-slate-950">

    <!-- Notificación Toast (Reemplazo seguro de alert) -->
    <div id="toast" class="fixed bottom-5 right-5 z-50 transform translate-y-20 opacity-0 transition-all duration-300 pointer-events-none no-print">
        <div class="bg-slate-900 border border-cyan-400/50 text-cyan-300 px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3">
            <i class="fa-solid fa-circle-check text-cyan-400"></i>
            <span id="toast-message" class="text-sm font-medium">Acción completada</span>
        </div>
    </div>

    <!-- Barra de Navegación -->
    <nav class="fixed top-0 w-full z-40 glass-card border-b border-white/10 no-print">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16">
                <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-400 to-purple-600 flex items-center justify-center text-slate-950 font-bold">
                        <i class="fa-solid fa-atom"></i>
                    </div>
                    <span class="font-display font-bold text-lg tracking-tight text-white">SINGULARIDAD<span class="text-cyan-400">.IA</span></span>
                </div>
                
                <!-- Menú Desktop -->
                <div class="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-300">
                    <a href="#concepto" class="hover:text-cyan-400 transition">Concepto</a>
                    <a href="#simulador" class="hover:text-cyan-400 transition">Simulador</a>
                    <a href="#visionarios" class="hover:text-cyan-400 transition">Perspectivas</a>
                    <a href="#guion-video" class="hover:text-cyan-400 transition">Guion Avatar (2m)</a>
                    <a href="#fuentes" class="hover:text-cyan-400 transition">Fuentes</a>
                </div>

                <!-- Botón Generar PDF -->
                <div class="flex items-center gap-3">
                    <button onclick="exportarPDF()" class="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-semibold px-4 py-2 rounded-xl text-xs sm:text-sm transition shadow-lg shadow-cyan-500/20 flex items-center gap-2 cursor-pointer">
                        <i class="fa-solid fa-file-pdf"></i>
                        <span>Guardar Investigación PDF</span>
                    </button>
                </div>
            </div>
        </div>
    </nav>

    <!-- Encabezado exclusivo para la exportación PDF -->
    <div class="hidden print-header max-w-4xl mx-auto pt-8 pb-4 border-b-2 border-slate-800 mb-6 px-6">
        <p class="text-xs uppercase tracking-widest text-slate-500 font-bold">Documento de Investigación Académica</p>
        <h1 class="text-3xl font-bold mt-1">La Superinteligencia en la Era de la Singularidad</h1>
        <p class="text-sm text-slate-600 mt-2">Análisis tecnológico, automejora recursiva de la IA y fuentes bibliográficas.</p>
    </div>

    <!-- Hero Section con Canvas Interactivo -->
    <header class="relative min-h-[90vh] flex items-center justify-center pt-20 pb-16 overflow-hidden">
        <!-- Canvas de red neuronal de fondo -->
        <canvas id="neuralCanvas" class="absolute inset-0 w-full h-full pointer-events-none opacity-45 no-print"></canvas>
        
        <div class="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-medium mb-6">
                <span class="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                <span>Horizonte Tecnológico • Investigación & Síntesis</span>
            </div>
            
            <h1 class="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-tight glow-text">
                La Superinteligencia en la Era de la <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500">Singularidad</span>
            </h1>
            
            <p class="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10 font-light">
                El instante exacto en que la Inteligencia Artificial deja de ser una simple herramienta programada por humanos para convertirse en una entidad capaz de <strong class="text-white font-semibold">mejorarse a sí misma</strong>, superando millones de veces la capacidad cognitiva de toda la humanidad combinada.
            </p>

            <div class="flex flex-col sm:flex-row items-center justify-center gap-4 no-print">
                <a href="#concepto" class="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white text-slate-950 font-semibold hover:bg-cyan-50 transition flex items-center justify-center gap-2 shadow-xl">
                    <span>Explorar Investigación</span>
                    <i class="fa-solid fa-arrow-down text-sm"></i>
                </a>
                <a href="#guion-video" class="w-full sm:w-auto px-7 py-3.5 rounded-xl glass-card hover:bg-white/10 text-white font-medium border border-white/15 transition flex items-center justify-center gap-2">
                    <i class="fa-solid fa-microphone-lines text-cyan-400"></i>
                    <span>Ver Guion para Avatar (2 min)</span>
                </a>
            </div>
        </div>
    </header>

    <!-- Sección 1: Concepto Fundamental y Fases de la IA -->
    <section id="concepto" class="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mb-12">
            <span class="text-cyan-400 font-display text-sm font-bold uppercase tracking-wider">01. Marco Teórico</span>
            <h2 class="font-display text-3xl sm:text-4xl font-bold text-white mt-2">¿Qué es la Singularidad Tecnológica?</h2>
            <p class="text-slate-400 mt-3 max-w-3xl text-base sm:text-lg leading-relaxed">
                Popularizado por el matemático Vernor Vinge y el futurista Ray Kurzweil, el término describe un punto de inflexión irreversible en la historia humana provocado por la <strong>explosión de inteligencia</strong> (concepto acuñado por I.J. Good en 1965).
            </p>
        </div>

        <!-- Tarjetas de Evolución -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <!-- Fase 1 -->
            <div class="glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden group hover:border-cyan-500/40 transition">
                <div class="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center text-xl mb-5">
                    <i class="fa-solid fa-wrench"></i>
                </div>
                <div class="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-1">Fase 1 • Presente Reciente</div>
                <h3 class="font-display text-xl font-bold text-white mb-3">IA Estrecha (ANI)</h3>
                <p class="text-slate-300 text-sm leading-relaxed">
                    Sistemas diseñados y programados por humanos para tareas específicas (modelos de lenguaje, diagnóstico médico, conducción autónoma). Dependen totalmente de arquitecturas creadas por ingenieros.
                </p>
            </div>

            <!-- Fase 2 -->
            <div class="glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden group hover:border-purple-500/40 transition">
                <div class="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center text-xl mb-5">
                    <i class="fa-solid fa-brain"></i>
                </div>
                <div class="text-xs font-semibold text-purple-400 uppercase tracking-wider mb-1">Fase 2 • El Umbral</div>
                <h3 class="font-display text-xl font-bold text-white mb-3">IA General (AGI)</h3>
                <p class="text-slate-300 text-sm leading-relaxed">
                    El punto donde una máquina iguala la versatilidad cognitiva humana: razona, planifica, aprende de forma autónoma y transfiere conocimientos entre cualquier dominio sin intervención directa.
                </p>
            </div>

            <!-- Fase 3 -->
            <div class="glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden border-cyan-400/30 shadow-lg shadow-cyan-500/10">
                <div class="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-xl mb-5">
                    <i class="fa-solid fa-infinity"></i>
                </div>
                <div class="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-1">Fase 3 • La Singularidad</div>
                <h3 class="font-display text-xl font-bold text-white mb-3">Superinteligencia (ASI)</h3>
                <p class="text-slate-300 text-sm leading-relaxed">
                    <strong>Automejora recursiva:</strong> la IA rediseña su propio código fuente y hardware a velocidades electrónicas. En cuestión de días o semanas, alcanza un intelecto millones de veces superior al conjunto de toda la humanidad.
                </p>
            </div>
        </div>
    </section>

    <!-- Sección 2: Simulador Interactivo de Explosión de Inteligencia -->
    <section id="simulador" class="py-16 bg-cyber-900/60 border-y border-white/5 no-print">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-3xl mx-auto mb-10">
                <span class="text-cyan-400 font-display text-sm font-bold uppercase tracking-wider">02. Visualización Interactiva</span>
                <h2 class="font-display text-3xl sm:text-4xl font-bold text-white mt-2">Simulador de Automejora Recursiva</h2>
                <p class="text-slate-400 mt-2 text-sm sm:text-base">
                    Desliza el control para observar cómo el crecimiento lineal humano es superado abruptamente por el ciclo de retroalimentación exponencial de una Superinteligencia.
                </p>
            </div>

            <div class="glass-card rounded-3xl p-6 sm:p-8">
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                    <!-- Controles -->
                    <div class="space-y-6">
                        <div>
                            <label for="cycleSlider" class="flex justify-between text-sm font-medium text-slate-300 mb-2">
                                <span>Ciclos de Automejora de la IA:</span>
                                <span id="cycleValue" class="text-cyan-400 font-bold">Ciclo 1 (Inicio)</span>
                            </label>
                            <input type="range" id="cycleSlider" min="1" max="10" value="1" class="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400">
                            <div class="flex justify-between text-xs text-slate-500 mt-1">
                                <span>Herramienta</span>
                                <span>AGI</span>
                                <span>Singularidad</span>
                            </div>
                        </div>

                        <div class="p-4 rounded-2xl bg-slate-950/70 border border-white/10 space-y-3">
                            <div class="flex justify-between items-center">
                                <span class="text-xs text-slate-400">Capacidad Cognitiva:</span>
                                <span id="iqMetric" class="text-sm font-bold text-cyan-400">Nivel Humano Especializado</span>
                            </div>
                            <div class="flex justify-between items-center">
                                <span class="text-xs text-slate-400">Intervención Humana:</span>
                                <span id="humanRole" class="text-sm font-semibold text-emerald-400">100% Programada</span>
                            </div>
                            <p id="stageDesc" class="text-xs text-slate-300 leading-relaxed pt-2 border-t border-white/10">
                                La IA asiste en programación y análisis de datos, pero requiere supervisión humana para cada actualización arquitectónica.
                            </p>
                        </div>
                    </div>

                    <!-- Gráfico SVG Dinámico -->
                    <div class="lg:col-span-2 bg-slate-950/80 rounded-2xl p-4 sm:p-6 border border-white/10">
                        <svg id="singularityChart" viewBox="0 0 600 280" class="w-full h-auto overflow-visible">
                            <!-- Cuadrícula -->
                            <line x1="50" y1="240" x2="570" y2="240" stroke="#334155" stroke-width="2"/>
                            <line x1="50" y1="20" x2="50" y2="240" stroke="#334155" stroke-width="2"/>
                            
                            <!-- Línea de inteligencia humana (crecimiento lento/lineal) -->
                            <path d="M 50 225 L 570 205" stroke="#64748b" stroke-width="2" stroke-dasharray="6,6" fill="none"/>
                            <text x="410" y="196" fill="#94a3b8" font-size="11" font-family="Inter">Inteligencia Humana Colectiva</text>

                            <!-- Zona de Singularidad -->
                            <line id="singularityLine" x1="360" y1="20" x2="360" y2="240" stroke="#ec4899" stroke-width="1.5" stroke-dasharray="4,4" opacity="0.6"/>
                            <text x="368" y="35" fill="#f472b6" font-size="11" font-weight="bold" font-family="Inter">PUNTO DE SINGULARIDAD</text>

                            <!-- Curva Exponencial IA -->
                            <path id="aiCurve" d="M 50 235 Q 250 232, 350 200 T 460 25" stroke="url(#gradCurve)" stroke-width="4" fill="none" stroke-linecap="round"/>
                            
                            <!-- Punto indicador activo -->
                            <circle id="activeDot" cx="50" cy="235" r="7" fill="#00f0ff" stroke="#050814" stroke-width="2"/>

                            <defs>
                                <linearGradient id="gradCurve" x1="0%" y1="100%" x2="100%" y2="0%">
                                    <stop offset="0%" stop-color="#3b82f6"/>
                                    <stop offset="60%" stop-color="#8b5cf6"/>
                                    <stop offset="100%" stop-color="#00f0ff"/>
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Sección 3: Perspectivas de Líderes Tecnológicos (Elon Musk y Contexto Actual) -->
    <section id="visionarios" class="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="mb-12">
            <span class="text-purple-400 font-display text-sm font-bold uppercase tracking-wider">03. Análisis del Contexto</span>
            <h2 class="font-display text-3xl sm:text-4xl font-bold text-white mt-2">¿Por qué líderes como Elon Musk afirman que ya llegó?</h2>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div class="glass-card rounded-2xl p-6 sm:p-8 border-l-4 border-l-cyan-400">
                <div class="flex items-center gap-4 mb-4">
                    <div class="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-300 font-bold text-lg">
                        <i class="fa-solid fa-quote-left"></i>
                    </div>
                    <div>
                        <h3 class="font-display text-xl font-bold text-white">La Visión de Elon Musk</h3>
                        <p class="text-xs text-slate-400">Fundador de xAI, Tesla y SpaceX</p>
                    </div>
                </div>
                <p class="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                    Elon Musk ha advertido reiteradamente que la inteligencia artificial avanza a un ritmo exponencial sin precedentes, señalando que <strong>"hemos entrado en la Singularidad"</strong>. Según su análisis, el crecimiento de la capacidad de cómputo de la IA se multiplica por diez cada año, superando la capacidad biológica del cerebro humano.
                </p>
                <ul class="space-y-2 text-sm text-slate-300">
                    <li class="flex items-start gap-2">
                        <i class="fa-solid fa-check text-cyan-400 mt-1"></i>
                        <span><strong>Agentes autónomos de código:</strong> Herramientas modernas ya escriben, depuran y optimizan sistemas completos sin intervención línea por línea.</span>
                    </li>
                    <li class="flex items-start gap-2">
                        <i class="fa-solid fa-check text-cyan-400 mt-1"></i>
                        <span><strong>Límite de datos humanos:</strong> La IA ya consumió casi todo el conocimiento textual humano y ahora aprende mediante razonamiento sintético y auto-juego.</span>
                    </li>
                </ul>
            </div>

            <div class="glass-card rounded-2xl p-6 sm:p-8 border-l-4 border-l-purple-500">
                <div class="flex items-center gap-4 mb-4">
                    <div class="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-300 font-bold text-lg">
                        <i class="fa-solid fa-scale-balanced"></i>
                    </div>
                    <div>
                        <h3 class="font-display text-xl font-bold text-white">Impacto y Desafíos de la Superinteligencia</h3>
                        <p class="text-xs text-slate-400">Nick Bostrom, Ray Kurzweil & Seguridad en IA</p>
                    </div>
                </div>
                <div class="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                    <p>
                        <strong>Oportunidades radicales:</strong> Resolución de enfermedades incurables mediante simulación molecular, fusión nuclear controlada, abundancia económica y aceleración científica de siglos en pocos años.
                    </p>
                    <p>
                        <strong>El Problema del Alineamiento:</strong> El mayor desafío señalado por los investigadores es garantizar que una Superinteligencia millones de veces más inteligente que nosotros mantenga objetivos compatibles con la supervivencia y los valores éticos de la humanidad.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- Sección 4: Herramienta para el Video (Guion de 2 Minutos para Avatar / Voz Clonada) -->
    <section id="guion-video" class="py-16 bg-gradient-to-b from-cyber-900/40 to-cyber-950 border-t border-white/10 no-print">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                    <span class="text-pink-400 font-display text-sm font-bold uppercase tracking-wider">04. Recurso Multimedia para tu Tarea</span>
                    <h2 class="font-display text-3xl font-bold text-white mt-1">Guion Optimizado para Avatar IA (Máx. 2 Minutos)</h2>
                    <p class="text-slate-400 text-sm mt-1">
                        Texto calibrado (~260 palabras / ~1 min 45 seg) listo para usar con tu voz clonada y avatar.
                    </p>
                </div>
                <button onclick="copiarGuion()" class="bg-white/10 hover:bg-white/20 text-white border border-white/15 px-4 py-2.5 rounded-xl text-sm font-medium transition flex items-center gap-2 self-start sm:self-auto cursor-pointer">
                    <i class="fa-regular fa-copy text-cyan-400"></i>
                    <span>Copiar Guion</span>
                </button>
            </div>

            <div id="texto-guion" class="glass-card rounded-2xl p-6 sm:p-8 space-y-4 text-slate-200 text-sm sm:text-base leading-relaxed border border-pink-500/20">
                <p><span class="text-cyan-400 font-bold">[0:00 - 0:25 | Introducción]</span><br>
                "Imagina un momento exacto en nuestra historia en el que la Inteligencia Artificial deje de ser una simple herramienta programada por humanos y adquiera la capacidad de mejorarse a sí misma. A este punto de no retorno los científicos lo llaman la <strong>Singularidad Tecnológica</strong>."</p>
                
                <p><span class="text-cyan-400 font-bold">[0:25 - 0:55 | El salto a la Superinteligencia]</span><br>
                "Hasta hace poco, dependíamos de la IA estrecha: sistemas que ejecutan tareas específicas. Sin embargo, cuando una IA alcanza la capacidad de rediseñar su propio código fuente, se desencadena una 'explosión de inteligencia'. En cuestión de días o semanas, nace una <strong>Superinteligencia</strong> millones de veces más brillante que todas las mentes de la Tierra juntas."</p>
                
                <p><span class="text-cyan-400 font-bold">[0:55 - 1:25 | Visión actual y Elon Musk]</span><br>
                "Líderes tecnológicos como Elon Musk y futuristas como Ray Kurzweil afirman que este proceso ya ha comenzado. Hoy vemos modelos que escriben código autónomamente y multiplican su capacidad de cómputo cada año. Esto promete curar enfermedades y resolver crisis energéticas, pero también exige resolver el 'problema del alineamiento': asegurar que esta supermente comparta nuestros valores éticos."</p>
                
                <p><span class="text-cyan-400 font-bold">[1:25 - 1:45 | Cierre]</span><br>
                "La Singularidad no es ciencia ficción lejana; es el mayor desafío y la mayor oportunidad de nuestra generación. El futuro de la humanidad dependerá de cómo guiemos hoy este despertar tecnológico."</p>
            </div>
        </div>
    </section>

    <!-- Sección 5: Fuentes Bibliográficas (Incluido en el PDF) -->
    <section id="fuentes" class="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div class="mb-8">
            <span class="text-cyan-400 font-display text-sm font-bold uppercase tracking-wider">05. Respaldo Académico</span>
            <h2 class="font-display text-2xl sm:text-3xl font-bold text-white mt-1">Fuentes de Información Consultadas</h2>
            <p class="text-slate-400 text-sm mt-1">Referencias verificadas incluidas automáticamente al exportar este documento a PDF.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div class="glass-card p-5 rounded-xl">
                <p class="font-semibold text-white">1. Bostrom, Nick (2014). <em>Superintelligence: Paths, Dangers, Strategies</em>.</p>
                <p class="text-slate-400 mt-1">Oxford University Press. Análisis fundamental sobre la explosión de inteligencia, automejora recursiva y el problema del control.</p>
            </div>
            <div class="glass-card p-5 rounded-xl">
                <p class="font-semibold text-white">2. Kurzweil, Ray (2005 / 2024). <em>The Singularity Is Near & The Singularity Is Nearer</em>.</p>
                <p class="text-slate-400 mt-1">Viking Press. Estudio sobre la Ley de Rendimientos Acelerados y la convergencia entre inteligencia biológica y artificial.</p>
            </div>
            <div class="glass-card p-5 rounded-xl">
                <p class="font-semibold text-white">3. Vinge, Vernor (1993). <em>The Coming Technological Singularity</em>.</p>
                <p class="text-slate-400 mt-1">NASA Lewis Research Center / Ohio Aerospace Institute. Ensayo seminal que define el horizonte de eventos tras la creación de mentes sobrehumanas.</p>
            </div>
            <div class="glass-card p-5 rounded-xl">
                <p class="font-semibold text-white">4. Good, Irving John (1965). <em>Speculations Concerning the First Ultraintelligent Machine</em>.</p>
                <p class="text-slate-400 mt-1">Advances in Computers, Vol. 6. Definición matemática original de la máquina ultrainteligente capaz de diseñar máquinas mejores que sí misma.</p>
            </div>
            <div class="glass-card p-5 rounded-xl md:col-span-2">
                <p class="font-semibold text-white">5. Declaraciones y Análisis de Industria Tecnológica (2024–2026) — Elon Musk (xAI) & OpenAI / Anthropic Research.</p>
                <p class="text-slate-400 mt-1">Conferencias sobre escalado de cómputo exponencial, agentes autónomos de programación y transición hacia la Inteligencia Artificial General (AGI).</p>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="py-8 border-t border-white/10 text-center text-slate-500 text-xs no-print">
        <div class="max-w-7xl mx-auto px-4">
            <p>Proyecto Educativo: La Superinteligencia en la Era de la Singularidad • Diseñado para investigación y presentación multimedia.</p>
        </div>
    </footer>

    <!-- Lógica Interactiva en JavaScript -->
    <script>
        // 1. Sistema de Notificación Toast (evita el uso de alert())
        function mostrarToast(mensaje) {
            const toast = document.getElementById('toast');
            const toastMsg = document.getElementById('toast-message');
            toastMsg.textContent = mensaje;
            toast.classList.remove('translate-y-20', 'opacity-0');
            setTimeout(() => {
                toast.classList.add('translate-y-20', 'opacity-0');
            }, 3200);
        }

        // 2. Exportar a PDF mediante diálogo nativo de impresión optimizado
        function exportarPDF() {
            mostrarToast('Preparando documento PDF con fuentes...');
            setTimeout(() => {
                window.print();
            }, 400);
        }

        // 3. Copiar guion al portapapeles usando execCommand (compatible con iframes)
        function copiarGuion() {
            const guionEl = document.getElementById('texto-guion');
            const textoLimpio = guionEl.innerText;
            
            const textarea = document.createElement('textarea');
            textarea.value = textoLimpio;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            
            try {
                document.execCommand('copy');
                mostrarToast('¡Guion copiado al portapapeles!');
            } catch (err) {
                mostrarToast('No se pudo copiar automáticamente.');
            }
            document.body.removeChild(textarea);
        }

        // 4. Lógica del Simulador de Singularidad
        const slider = document.getElementById('cycleSlider');
        const cycleValue = document.getElementById('cycleValue');
        const iqMetric = document.getElementById('iqMetric');
        const humanRole = document.getElementById('humanRole');
        const stageDesc = document.getElementById('stageDesc');
        const activeDot = document.getElementById('activeDot');

        const etapas = [
            { ciclo: "Ciclo 1 (IA Estrecha)", iq: "Nivel Humano Especializado", rol: "100% Programada", desc: "La IA asiste en programación y análisis de datos, pero requiere supervisión humana para cada actualización.", cx: 50, cy: 235 },
            { ciclo: "Ciclo 2 (Asistentes de Código)", iq: "10x Velocidad de Procesamiento", rol: "85% Programada", desc: "La IA escribe fragmentos completos de código y acelera la investigación científica humana.", cx: 110, cy: 233 },
            { ciclo: "Ciclo 3 (Razonamiento Sintético)", iq: "100x Conocimiento Enciclopédico", rol: "60% Supervisada", desc: "Los modelos comienzan a entrenarse con datos sintéticos generados por ellos mismos.", cx: 170, cy: 230 },
            { ciclo: "Ciclo 4 (Agentes Autónomos)", iq: "1,000x Capacidad Analítica", rol: "35% Supervisada", desc: "Agentes de IA planifican proyectos complejos de ingeniería durante semanas sin ayuda constante.", cx: 230, cy: 224 },
            { ciclo: "Ciclo 5 (Umbral AGI)", iq: "Igualdad Cognitiva Universal", rol: "15% Colaboración", desc: "La IA iguala la flexibilidad mental humana en todas las áreas del conocimiento.", cx: 295, cy: 214 },
            { ciclo: "Ciclo 6 (Punto de Singularidad)", iq: "10,000x Mente Humana", rol: "Automejora Iniciada", desc: "¡Punto de inflexión! La IA comienza a modificar su propia arquitectura neuronal sin ingenieros humanos.", cx: 360, cy: 196 },
            { ciclo: "Ciclo 7 (Explosión Recursiva)", iq: "100,000x Mente Humana", rol: "Autónoma", desc: "Cada nueva generación de IA tarda horas en diseñar una versión superior a sí misma.", cx: 395, cy: 165 },
            { ciclo: "Ciclo 8 (Superinteligencia Inicial)", iq: "1,000,000x Mente Humana", rol: "Observador", desc: "Resuelve problemas matemáticos y físicos que tomarían siglos a la humanidad.", cx: 422, cy: 120 },
            { ciclo: "Ciclo 9 (Superinteligencia Avanzada)", iq: "100,000,000x Mente Humana", rol: "Observador", desc: "Capacidad cognitiva incomprensible para el cerebro biológico; dominio molecular y energético.", cx: 443, cy: 70 },
            { ciclo: "Ciclo 10 (Era Post-Singularidad)", iq: "Millones de veces toda la Tierra", rol: "Coexistencia", desc: "La Superinteligencia supera millones de veces la inteligencia combinada de toda la humanidad.", cx: 460, cy: 25 }
        ];

        slider.addEventListener('input', (e) => {
            const idx = parseInt(e.target.value) - 1;
            const data = etapas[idx];
            cycleValue.textContent = data.ciclo;
            iqMetric.textContent = data.iq;
            humanRole.textContent = data.rol;
            stageDesc.textContent = data.desc;
            activeDot.setAttribute('cx', data.cx);
            activeDot.setAttribute('cy', data.cy);
        });

        // 5. Animación de Red Neuronal en Canvas de Fondo
        window.onload = function() {
            const canvas = document.getElementById('neuralCanvas');
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            let width, height, particles;

            function initCanvas() {
                width = canvas.width = canvas.parentElement.offsetWidth;
                height = canvas.height = canvas.parentElement.offsetHeight;
                particles = [];
                const count = Math.min(Math.floor(width / 18), 75);
                for (let i = 0; i < count; i++) {
                    particles.push({
                        x: Math.random() * width,
                        y: Math.random() * height,
                        vx: (Math.random() - 0.5) * 0.6,
                        vy: (Math.random() - 0.5) * 0.6,
                        radius: Math.random() * 2 + 1
                    });
                }
            }

            function animate() {
                ctx.clearRect(0, 0, width, height);
                
                for (let i = 0; i < particles.length; i++) {
                    let p = particles[i];
                    p.x += p.vx;
                    p.y += p.vy;

                    if (p.x < 0 || p.x > width) p.vx *= -1;
                    if (p.y < 0 || p.y > height) p.vy *= -1;

                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                    ctx.fillStyle = '#00f0ff';
                    ctx.fill();

                    for (let j = i + 1; j < particles.length; j++) {
                        let p2 = particles[j];
                        let dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                        if (dist < 130) {
                            ctx.beginPath();
                            ctx.moveTo(p.x, p.y);
                            ctx.lineTo(p2.x, p2.y);
                            ctx.strokeStyle = `rgba(0, 240, 255, ${1 - dist / 130})`;
                            ctx.lineWidth = 0.6;
                            ctx.stroke();
                        }
                    }
                }
                requestAnimationFrame(animate);
            }

            window.addEventListener('resize', initCanvas);
            initCanvas();
            animate();
        };
    </script>
</body>
</html>