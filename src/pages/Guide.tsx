import { ArrowLeft, ShieldCheck, Dog, Star, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Guide() {
  const navigate = useNavigate();

  return (
    <div className="bg-[#fdfcf8] text-slate-800 min-h-screen pb-24">
      <header className="sticky top-0 z-50 flex items-center bg-[#fdfcf8]/95 backdrop-blur-md p-4 border-b border-gold/20 justify-between shadow-sm">
        <button onClick={() => navigate(-1)} className="flex size-10 items-center justify-center rounded-full hover:bg-gold/10 transition-colors cursor-pointer">
          <ArrowLeft className="text-navy" />
        </button>
        <h2 className="text-navy text-sm font-bold font-serif uppercase tracking-[0.15em]">RiodeLuna</h2>
        <div className="flex size-10 items-center justify-center">
          <ShieldCheck className="text-gold" />
        </div>
      </header>

      <div className="relative w-full">
        <div className="aspect-[16/10] w-full overflow-hidden relative shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1c2c]/90 via-[#1a1c2c]/30 to-transparent z-10"></div>
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDprnt8MZYWIzEgp5CzQzar51ZiZhyuCjQW43D0nWIrc-C_olr9mfmPAotBTqPbPjY-I1KCQOEygzDt_nhQXSOgCkOvjjswjU9YAQE8sYqTlMGnH2bDDNOTXkD2xl7_0KyHgkQ3AppF6qNB2ws9pChnQtiakvYeqigBjnqkv7VNYLyI3ua8adTc8boBbAtUKC2pnad6qEtEnwdAj8YNw_DPTyQra7SxW59tsHqxPVp_t_PsZ5yWNR5nE7s7VWhYz155vhaYgTZ-LlXa" 
            alt="Yorkshire Terrier Cachorro" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute bottom-6 left-6 right-6 z-20 text-center">
            <span className="text-gold text-[10px] font-bold uppercase tracking-[0.3em] mb-2 block">Guía Maestra</span>
            <h1 className="text-white text-3xl font-bold leading-tight font-serif drop-shadow-md">Guía Completa de Cuidados</h1>
          </div>
        </div>
      </div>

      <main className="px-5 py-6 space-y-8">
        <section className="prose prose-slate max-w-none">
          <div className="flex items-center gap-2 mb-3">
            <Dog className="text-gold" size={24} />
            <h2 className="font-serif text-2xl font-bold text-[#1a1c2c] m-0">El Nuevo Integrante de la Familia</h2>
          </div>
          <div className="text-slate-600 leading-relaxed text-justify text-sm space-y-4">
            <p>
              Empieza una nueva aventura……Ha llegado a tu casa una hermosa mascota, parece un muñequito, pero es un ser vivo de carne y hueso, capaz de dar mucho amor.
            </p>
            <p>
              Quizá viene de un largo viaje antes de llegar a su nuevo hogar, es muy pequeño y tantas cosas extrañas, ruidos y gente, le provocaron estrés durante su traslado, y necesita que lo apapaches y lo hagas sentir querido y protegido.
            </p>
            <p className="font-semibold italic text-center text-navy">
              "Necesitará de tu paciencia para pronto adaptarse"
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>En ocasiones los cambios de hogar, de cama, la ausencia de sus hermanitos y el cambio de clima pueden provocarle transtornos digestivos, y diarrea transitoria (1-2 dias).</li>
            </ul>
            <p>
              En ocasiones la alegria de tener un yorkie en casa y convivir con niños puede llevar largos peridos de juego que distraiga de sus horarios de alimentación y toma de agua.
            </p>
            <p className="font-bold text-navy">Ponga especial cuidado si hay Niños en casa</p>
            <p>
              Permita periodos de juego cortos con el cachorro, una hora por la mañana y otra por la tarde, dejelo descansar poco a poco será un compañero de juego incansable.
            </p>
            <p>
              Ponga a su alcance agua fresca y purificada, protégalo del clima extremo, NO lo exponga a corrientes de aire frio, NI lo deje sólo en climas calurosos.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Con los cuidados mínimos necesarios, tendrá un cachorro feliz reconociendo su nuevo hogar.</li>
            </ul>
          </div>
        </section>

        <section className="bg-red-50 p-6 rounded-2xl border-l-4 border-red-500 relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="font-bold text-red-700 uppercase tracking-wider mb-3 flex items-center gap-2 text-sm">
              Atención Crítica
            </h3>
            <p className="font-bold text-[#1a1c2c] text-lg mb-2 font-serif">*** VIGILE QUE NO DEJE DE COMER ***</p>
            <p className="text-slate-700 text-sm mb-4">
              ***QUE TOME AGUA *** (moderadamente, en climas muy calurosos puedo tomar agua en EXCESO y hacerlo(a) sentir con estomago lleno y por lo tanto no come y por ésta razón podría debilitarse, hasta la hipoglucemia).
            </p>
            <div className="bg-white p-3 rounded-lg border border-red-100">
              <p className="text-xs text-slate-600">
                <strong className="text-[#1a1c2c] block mb-1">Recomendación:</strong>
                EN CASO DE HIPOGLUCEMIA RECOMENDAMOS DARLE NUTRIGEL PLUS GEL. Se recomienda tener en casa un tubo de NUTRIGEL PLUS GEL, o darle miel de maíz, para que le abra el apetito y le suba sus niveles de glucosa.
              </p>
            </div>
          </div>
        </section>

        <Accordion title="Seguridad en el Hogar">
          <ul className="list-disc pl-5 space-y-3">
            <li>El primer día en casa debe observar todos los objetos que resultaran un arma peligrosa para su cachorro. Cualquier objeto tirado como simples basuritas, tapitas, plantas,,,,, como buen explorador todo lo comerá y podría provocarle serios problemas.</li>
            <li>Deberá echarle un vistazo a cables sueltos, de teléfono, clavijas, peceras bajas, objetos sobre los que pueda recargarse al parase (jarrones) y tirarlos o jalarlos. Así como botellas con solventes o venenos, trampas para ratones, en fin…</li>
          </ul>
        </Accordion>

        <Accordion title="Alimentación: El Inicio" isOpen>
          <div className="space-y-4">
            <p className="font-bold text-red-600">..NO le des leche.</p>
            <p>
              <strong>LA MEJOR COMIDA</strong> siempre será la croqueta, ya que es un alimento bien balanceado, y que limpia sus dientes y conserva sus heces firmes, puedes hacer una combinación de dos marcas recomendadas.
            </p>
            <p className="font-bold text-red-600">
              JAMAS!!!! le des Carnaza, puede comer un trozo y causarle problemas intestinales, hasta una obstucción y muerte.
            </p>
            <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200 text-yellow-800">
              <strong>¡¡¡¡ CUIDAD0 ¡¡¡¡</strong> No lo descuides sobre la cama, el sofá o escalón, es aún un cachorro travieso y resulta peligroso un brinco, que puede causar serias fracturas.
            </div>
          </div>
        </Accordion>

        <Accordion title="Educación y Vacunas">
          <div className="space-y-4">
            <p>Tu Yorkie lleva su cartilla de vacunación al corriente, con vacunas y desparacitaciones.</p>
            <p className="font-bold text-navy">
              IMPORTANTE: hasta que el ciclo de vacunas no se haya completado, el cachorro no deberá salir de casa y no tener contacto con perros de fuera.
            </p>
            <p>SIEMPRE debe tener cerca un traste con agua limpia Y purificada y cambiarla a diario.</p>
            <ul className="space-y-3">
              <li><strong>NUNCA</strong>, lo regañes o maltrates cuando ya se hizo del baño, será inútil porque no sabrá porque lo regañas, lo mejor será ir por un papel y limpiar cuando él no te vea.</li>
              <li><strong>NUNCA</strong>, lo golpees con un periódico, podría orinarse siempre por tenerte miedo.</li>
              <li><strong>NUNCA</strong>, restriegues su hocico en sus heces u orina. Con un poco Paciencia, constancia y entusiasmo lograras que tu cachorro sea aseado.</li>
            </ul>
            <p>Tu Yorkie no es un juguete, es un ser vivo y como tal debes tratarlo, si tienes niños pequeños debes de vigilar su convivencia.</p>
            <p>Son tan frágiles que un golpe, o volar por los aires con caída abrupta podría causarle fracturas serias, o lesiones óseas a largo plazo.</p>
          </div>
        </Accordion>

        <Accordion title="El Cuidado del Pelo">
          <div className="space-y-4">
            <p>Un Yorky, a diferencia de otras razas, puedes bañarlo cada semana sin problema....que necesitas:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Un cepillo con cerdas de acero de preferencia sin bolitas en las puntas</li>
              <li>Un peine de acero</li>
              <li>Ligitas de goma</li>
              <li>Secadora de pelo</li>
            </ul>
            <p><strong>SHAMPOO:</strong> El mejor es el que le quede mejor a tu yorky, Podemos recomendarte algunas marcas, siempre buscando el más hidratante y con aceites naturales:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>MANE N´TALE</li>
              <li>PROCLAIM CON ACEITE DE OLIVA</li>
              <li>AVENA DE TIO NACHO</li>
              <li>BIOTERA</li>
            </ul>
            <p>Y su acondicionador, algunos de estos productos tienen tambien spray para uso en seco que te permite mantener fresco e hidratado el pelo.</p>
            <p>Algunas marcas de productos importados:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>CRIS CRISTHENSEN</li>
              <li>VELLUS</li>
              <li>CROW ROYAL</li>
            </ul>
            <p>Lo más importante es que el manto siempre esté limpio y libre de polvo, si sale a jardines al terminar hidrata y cepilla para retirar las carrillitas del pasto.</p>
            <p>Cuando el mante este largo puedes agregar un rocio ligero de aceite como el de Argan, Almendras, Jojoba.</p>
          </div>
        </Accordion>

        <section className="bg-[#560f17] text-white rounded-2xl p-6 relative overflow-hidden shadow-xl mt-6 border border-gold/20">
          <div className="flex items-center gap-3 mb-6 border-b border-gold/30 pb-4">
            <Star className="text-gold" size={24} />
            <h3 className="font-serif text-2xl text-gold">Estándar Racial</h3>
          </div>
          <div className="space-y-6 relative z-10 text-sm font-light leading-relaxed text-slate-200">
            <p>
              EL YORKSHIRE ES PERFECTAMENTE DEFINIDO. EL ESTANDAR MARCA UN MINIMO DE 1.800 Kg hasta un PESO MÁXIMO DE 3 .175 Kgs.
              EL PESO IDEAL ES CONSIDERADO ENTRE 2 Y 2 .800 kg TANTO EN MACHOS COMO EN HEMBRAS.
            </p>
            <p>
              EL TAMAÑO DE YORKSHIRE, como en todas las razas esta determinado por un factor genético y constituye UN ERROR EL TRATAR DE CONTROLARLO, LIMITANDOLE LA COMIDA AL PERRO, CON UNA ALIMENTACIÓN DEFICIENTE, O ESCASA, ESTO LO UNICO QUE HACE ES COMPROMETER LA SALUD DEL PERRO. PROVOCANDO RAQUITISMO Y DESNUTRICIÓN.
            </p>
            
            <div className="space-y-4">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gold mb-1 font-bold">Aspecto General</p>
                <p><strong>CARACTERÍSTICAS:</strong> despierto e inteligente, de temperamento brioso, pero con disposición equilibrada.</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gold mb-1 font-bold">Cabeza</p>
                <p>pequeña y plana, Hocico, no demasiado largo. Nariz completamente negra.</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gold mb-1 font-bold">La Dentadura</p>
                <p>con los dientes sanos pero nunca a desnivel, es admisible si es a nivel y cierre de mordida en tijera.</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gold mb-1 font-bold">Los Ojos</p>
                <p>de tamaño mediano no demasiado salientes ni abultados, ni saltones, obscuros, de color brillante con una expresión aguda e inteligente, y colocados de tal forma que las orejas deben ser pequeñas y en forma de “V” invertida, erguidas y no muy separadas cubiertas de pelo corto, de color dorado intenso.</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gold mb-1 font-bold">Cuerpo</p>
                <p>Compacto con costillar moderadamente arqueado, buenos riñones, línea dorsal completamente recta, sin tener la grupa alta, arqueada o hundida, bien proporcionado y muy compacto el lomo, mas bien corto y nivelado con la misma altura en los hombros.</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gold mb-1 font-bold">Miembros Anteriores y Posteriores</p>
                <p>Los miembros anteriores deben tener las escápulas bien inclinadas, patas rectas bien cubiertas de pelo, de color dorado intenso más oscuro en la raíz, que en las puntas y no más arriba de la articulación. Las patas delanteras y traseras rectas. Uñas perfectamente negras.</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gold mb-1 font-bold">Cola</p>
                <p>Acostumbra a amputarse a un tercio de su longitud, a una altura superior al nivel del dorso.</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gold mb-1 font-bold">Manto</p>
                <p>El pelo es largo, brillante, lacio y de textura sedosa, cae a los lados del cuerpo hasta el suelo, dividido por una raya en medio.</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gold mb-1 font-bold">Color</p>
                <p>Azul acero oscuro, se extiende desde la nuca hasta la raíz de la cola, con áreas doradas en la cabeza, el pecho, las patas y debajo de la cola. Todos los pelos dorados se caracterizan por ser más intensos en la raíz que en el medio y todavía algo mas claro en las puntas.</p>
                <p className="mt-2">Al nacer son negros excepto las patas, hocico, cejas y debajo de la cola donde tienen señas color canela.</p>
                <p className="mt-2">Comienza a manifestarse el cambio de color que va del negro al azul acero oscuro aproximadamente al cumplir un año, y va alcanzando paulatinamente su tonalidad característica, los largos y sedosos pelos del manto serán del ya descrito color mientras que los bigotes, las patas y barbas muestran diferentes tonos que van desde el rojizo hasta el dorado.</p>
                <p className="mt-2">El procedimiento usual es que el color tostado dorado comience a manifestarse entre la cuarta y la quinta semana al mismo tiempo que el pelaje del cuerpo se alarga. Si se manifiesta en el copete un color grisáceo este se diluirá en un dorado en los meses próximos aun que pueda demorar un año y mas, no obstante con este color grisáceo en la cabeza debe tener el cachorro, las señas doradas en el hocico patas pecho y orejitas. Generalmente el color del pelaje del cuerpo no aclara hasta los seis meses o más si este proceso comienza a muy temprana edad es muy probable que el manto sea más claro que el deseado.</p>
                <p className="mt-2">Este cambio se puede observar en la raya de la espina dorsal, si estos tonos son obscuros y lentos se puede esperar un muy buen color azul acero en su madurez, la madurez del color se alcanza hasta los dos o tres años de edad.</p>
                <p className="mt-2">Este proceso de maduración se apoya principalmente en las propiedades genéticas que el cachorro haya heredado de sus progenitores y se supone la posibilidad de las glándulas que gobiernan el color en cuanto a cambiar los pigmentos dando por supuesto que el cachorro goce de buena salud y exento de deficiencias nutritivas, la codificación glandular de el color estará de acuerdo con la capacidad de los genes aportados por los padres.</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gold mb-1 font-bold">Faltas</p>
                <p>se consideran todas aquellas con desviación del estándar, se considera un defecto que deberá penalizarse según la gravedad. cuerpo demasiado largo (trenecito) orejas grandes y caídas después de los seis meses de edad. espalda vencida, cóncava, grupa alta, miembros anteriores no rectos, o de hueso pesados miembros posteriores débiles o sin angulación uñas de las patas claras, no bien pigmentadas, pelo corto u ondulado, en los adultos prognatismo o anognata.</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gold mb-1 font-bold">Notas</p>
                <p>Normalmente pueden aumentar su peso hasta el año pero generalmente su crecimiento se completa a los seis meses de edad. Entre los tres y cuatro meses de edad sufren todos los cambios mas radicales del cuerpo, las piernas se alargan el cuerpo se estira se alarga el hocico y cambia con el crecimiento, de sus dientes.</p>
                <p className="mt-2">Después de esta edad los cachorritos crecerán lentamente aun que en algunos casos lo harán más de lo esperado.</p>
                <p className="mt-2">Posee un alto grado de sensibilidad, una expresión muy alegre, y no soporta los malos tratos, motivo por el cual requiere de educación con dulzura y delicadeza.</p>
                <p className="mt-2">Es altivo, algo que lo dota de un aire de importancia, mostrándonos un amor fuera de límites.</p>
                <p className="mt-2">Son desconfiados ante los extraños su estado siempre es de alerta y si no se ven en peligro en seguida se adaptarán a la situación.</p>
                <p className="mt-2 font-bold text-gold">El yorkie es uno de los perros miniatura, más atractivo. Combina un grado muy elevado de inteligencia con elegancia, porte y dulzura.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function Accordion({ title, isOpen = false, children }: { title: string, isOpen?: boolean, children: React.ReactNode }) {
  const [open, setOpen] = useState(isOpen);

  return (
    <div className="bg-white rounded-xl border border-gold/10 shadow-sm overflow-hidden">
      <button 
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 bg-slate-50"
      >
        <span className="font-serif text-base font-semibold text-[#1a1c2c]">{title}</span>
        {open ? <ChevronUp className="text-gold" /> : <ChevronDown className="text-gold" />}
      </button>
      {open && (
        <div className="p-5 space-y-4 text-sm text-slate-600 border-t border-gold/5">
          {children}
        </div>
      )}
    </div>
  );
}

