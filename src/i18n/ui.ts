export const ui = {
	en: {
		nav: {
			portfolio: 'Portfolio',
			skills: 'Skills',
			about: 'About me',
			contact: 'Contact',
			switch: 'Slovenščina',
			openMenu: 'Open navigation menu',
			closeMenu: 'Close navigation menu',
		},
		footer: 'Made with ❤️ in sLOVEnia. © 2026, Domen Koder.',
		home: {
			title: 'Domen Koder | Software Dev',
			description:
				'Explore the projects, experiments, and technical interests of Domen Koder, a software engineering student from Slovenia.',
			basedIn: 'Based in Slovenia 🇸🇮',
			headline: 'Software development and practical projects.',
			intro:
				"I'm Domen, a software engineering student based in Slovenia. This portfolio presents my projects, technical interests, and practical experience.",
			projects: 'See my projects',
			work: 'Get in touch',
			terminalTitle: '~/domen',
			terminal: [
				['whoami', 'domen koder'],
				['cat role.txt', 'student, web developer'],
				['ls skills/', 'astro  tailwind  typescript  wordpress  c  c++  linux'],
				['status', '● open to opportunities'],
			],
			featured: { label: 'Featured project', cta: 'Read the case study' },
		},
		about: {
			title: 'About me | Domen Koder',
			description: "A short summary of Domen Koder's interests.",
			heading: 'About Me',
			intro: [
				"Hi, I'm Domen — a developer from Slovenia 🇸🇮. I started out with HTML, CSS, and JavaScript, and gradually went deeper: Java, TypeScript, C++, Linux, and eventually the infrastructure layer — networking, self-hosted services, and edge computing with Cloudflare.",
				"I'm drawn to understanding how things actually work, not just how to use them. That means poking at operating systems, reading about low-level internals, and building projects that push past tutorials.",
			],
			sections: {
				education: 'Education',
				experience: 'Experience',
				now: 'Now',
				interests: 'Interests',
			},
			education: {
				degree: 'Computer Technician (SSI)',
				school: 'School Centre Nova Gorica (ŠCNG)',
			},
			student: 'Fourth-year student',
			nowIntro: 'A snapshot of what I’m building and learning at the moment.',
			nowUpdated: 'Updated December 2026',
			now: [
				'🔧 Working on moving the PGD Tolmin site from its prototype to WordPress',
				'🔨 Building and expanding my homelab',
				'🌍 Improving my German (currently A2)',
				'🧩 Practicing speedcubing',
			],
			interests: [
				{ icon: '🖥️', label: 'Operating Systems & Linux' },
				{ icon: '🔧', label: 'Homelabbing & Networking' },
				{ icon: '⚙️', label: 'Low-level & Open Source' },
				{ icon: '🚒', label: 'Firefighting' },
				{ icon: '📚', label: 'Book reading' },
				{ icon: '🌍', label: 'Language Learning' },
			],
			experience: [
				{
					role: 'Software Engineer',
					type: 'Practical training with an employer (PUD)',
					company: 'El Primero de la Lista S.L.',
					date: 'Mar 2026 - Apr 2026',
					location: 'Córdoba, Andalusia, Spain · On-site',
					description:
						'Completed through the Erasmus+ program. Developed a full-stack Laravel application for tracking tasks within the company.',
				},
				{
					role: 'System Administrator',
					type: 'Practical training with an employer (PUD)',
					company: 'Osnovna šola Franceta Bevka Tolmin',
					date: 'Feb 2025 - Mar 2025',
					location: 'Tolmin, Slovenia · On-site',
					description:
						'Provided IT support and assisted with system administration, while modernizing a legacy Java application for current Android devices.',
				},
			],
		},
		contact: {
			title: 'Contact | Domen Koder',
			description:
				'Contact Domen Koder about collaborations, opportunities, or an interesting idea.',
			available: 'Open to opportunities',
			heading: 'Get in touch',
			intro:
				'I’m open to collaborations, internships, and opportunities to work on software projects. Email me if you would like to connect or discuss an idea.',
			email: 'Email',
			emailNote: 'Best for collaborations and opportunities.',
			basedIn: 'Based in',
			location: 'Slovenia',
			locationNote: 'Open to remote and in-person opportunities.',
			emailAction: 'Send an email',
		},
		skills: {
			title: 'Skills | Domen Koder',
			description: "Learn about Domen Koder's skills as a software developer.",
			heading: 'My Skills',
			sections: {
				programming: 'Programming Languages',
				frameworks: 'Frameworks & Libraries',
				tools: 'Tools & Platforms',
				languages: 'Languages',
			},
			levels: {
				advanced: 'Advanced',
				intermediate: 'Intermediate',
				basic: 'Basic',
				native: 'Native',
			},
			spoken: [
				{ lang: 'Slovenian', level: 'Native' },
				{ lang: 'English', level: 'C1' },
				{ lang: 'German', level: 'A2' },
			],
			tools: [
				'Git & GitHub',
				'Linux / WSL',
				'Docker',
				'Hyper-V',
				'Networking',
				'Cloudflare',
			],
		},
		portfolio: {
			title: 'Portfolio | Domen Koder',
			description:
				'Explore the software, websites, and experiments built by Domen Koder.',
			heading: 'Projects',
			intro: 'A few projects that best represent my work.',
			featured: 'Featured project',
			featuredDescription:
				'A staging prototype for the Tolmin Volunteer Fire Department, created to improve access to public information and planned for migration to WordPress.',
			role: 'My role',
			roleDescription:
				'Designed the site structure and built the prototype with Astro and Tailwind CSS.',
			caseStudy: 'Case study',
			stagingPrototype: 'View staging prototype',
			source: 'Source code',
			liveDemo: 'Live demo',
			projectImageAlts: [
				'Screenshot of the PGD Tolmin website staging prototype',
				'Rayforge, a C++ raycasting project',
			],
			projectDescriptions: [
				'A C++ raycasting project exploring first-person rendering and the fundamentals of a game engine.',
			],
			status: { live: 'Live', inProgress: 'In progress', archived: 'Archived' },
		},
		project: {
			title: 'PGD Tolmin | Domen Koder',
			description:
				'A case study of the in-progress PGD Tolmin website prototype built by Domen Koder.',
			back: 'Back to projects',
			label: 'Case study · Staging prototype',
			imageAlt: 'Screenshot of the PGD Tolmin staging website prototype',
			imageCaption:
				'Screenshot from the current staging prototype; this is not the production website.',
			overview: 'Project overview',
			contribution: 'My contribution',
			completedWork: 'Completed prototype work',
			plannedNextSteps: 'Planned next steps',
			approach: 'How I approached it',
			technical: 'Technical focus',
			descriptionText:
				'A staging prototype for the Tolmin Volunteer Fire Department, designed to improve access to public information and planned for migration to WordPress.',
			body: {
				overview:
					'The organization previously had a website that is now offline. I am developing a staging prototype as the first step toward a replacement. It is not the public production website; it is being used to explore the content structure and layout before the final version is built in WordPress.',
				contribution:
					'I am taking over the website redesign. So far, I have organized the content and built a responsive prototype with Astro and Tailwind CSS. The prototype remains in staging; the planned next step is to implement the final site in WordPress.',
				completedWork: [
					'Organized the information structure to make key department details easier to find.',
					'Built responsive page layouts and components with Astro and Tailwind CSS.',
					'Prepared a staging prototype for review; it has not launched as the department’s public website.',
				],
				plannedNextSteps: [
					'Implement the final website in WordPress.',
					'Prepare the new site for a future public launch.',
				],
				approach: [
					"Organized the department's content and page structure.",
					'Built the layouts and components with Astro and Tailwind CSS.',
					'Checked the responsive presentation across screen sizes.',
					'Used the prototype to evaluate the design before the WordPress migration.',
				],
				technical:
					'The staging prototype uses Astro and Tailwind CSS to test the content structure and responsive layouts. The planned production website will be implemented in WordPress.',
			},
			stack: 'Stack',
			status: 'Status',
			projectType: 'Project type',
			deployment: 'Deployment',
			statusValue: 'In progress',
			projectTypeValue: 'Organization website prototype',
			deploymentValue: 'Staging environment',
			viewStaging: 'View staging prototype',
			viewSource: 'View source code',
		},
		notFound: {
			title: 'Page Not Found | Domen Koder',
			description: "Oops! The page you're looking for doesn't exist.",
			heading: 'Page not found',
			message: 'The page ran away. Probably scared of your code ;)',
			home: 'Go back home',
		},
	},
	sl: {
		nav: {
			portfolio: 'Projekti',
			skills: 'Znanja',
			about: 'O meni',
			contact: 'Kontakt',
			openMenu: 'Odpri navigacijski meni',
			closeMenu: 'Zapri navigacijski meni',
		},
		footer: 'Izdelano z ❤️ v sLOVEniji. © 2026, Domen Koder.',
		home: {
			title: 'Domen Koder | Programer',
			description:
				'Oglejte si projekte, eksperimente in tehnična zanimanja Domna Koderja, dijaka računalništva iz Slovenije.',
			basedIn: 'Iz Slovenije 🇸🇮',
			headline: 'Razvoj programske opreme in praktični projekti.',
			intro:
				'Sem Domen, dijak računalništva iz Slovenije. Na tem portfelju predstavljam svoje projekte, tehnična zanimanja in praktične izkušnje.',
			projects: 'Oglej si moje projekte',
			work: 'Stopi v stik',
			terminalTitle: '~/domen',
			terminal: [
				['whoami', 'domen koder'],
				['cat vloga.txt', 'dijak, spletni razvijalec'],
				['ls znanja/', 'astro  tailwind  typescript  wordpress  c  c++  linux'],
				['status', '● odprt za priložnosti'],
			],
			featured: { label: 'Izbrani projekt', cta: 'Preberi študijo primera' },
		},
		about: {
			title: 'O meni | Domen Koder',
			description: 'Kratek pregled zanimanj Domna Koderja.',
			heading: 'O meni',
			intro: [
				'Živjo, sem Domen, razvijalec iz Slovenije 🇸🇮. Začel sem z jeziki HTML, CSS in JavaScript, nato pa sem se poglobil v Javo, TypeScript, C++, Linux ter infrastrukturo, omrežja, samostojno gostovane storitve in robno računalništvo s Cloudflare-om.',
				'Zanima me, kako stvari zares delujejo, ne le kako jih uporabljati. Zato raziskujem operacijske sisteme, nizkonivojske podrobnosti in gradim projekte, ki presegajo običajne vaje.',
			],
			sections: {
				education: 'Izobrazba',
				experience: 'Izkušnje',
				now: 'Trenutno',
				interests: 'Hobiji',
			},
			education: {
				degree: 'Tehnik računalništva (SSI)',
				school: 'Šolski center Nova Gorica (ŠCNG)',
			},
			student: 'Dijak četrtega letnika',
			nowIntro: 'Kratek pregled tega, kar trenutno gradim in se učim.',
			nowUpdated: 'Posodobljeno: december 2026',
			now: [
				'🔧 Delam na prehodu spletne strani PGD Tolmin s prototipa na WordPress',
				'🔨 Gradim in širim domači laboratorij',
				'🌍 Izboljšujem znanje nemščine (trenutno A2)',
				'🧩 Vadim hitro sestavljanje Rubikove kocke',
			],
			interests: [
				{ icon: '🖥️', label: 'Operacijski sistemi in Linux' },
				{ icon: '🔧', label: 'Domači strežniki in omrežja' },
				{ icon: '⚙️', label: 'Nizkonivojsko programiranje in odprta koda' },
				{ icon: '🚒', label: 'Gasilstvo' },
				{ icon: '📚', label: 'Branje knjig' },
				{ icon: '🌍', label: 'Učenje jezikov' },
			],
			experience: [
				{
					role: 'Razvoj programske opreme',
					type: 'Praktično usposabljanje pri delodajalcu (PUD)',
					company: 'El Primero de la Lista S.L.',
					date: 'Mar 2026 - Apr 2026',
					location: 'Córdoba, Andaluzija, Španija · Na lokaciji',
					description:
						'Praksa je potekala v okviru programa Erasmus+. Razvil sem Laravelovo aplikacijo za spremljanje nalog v podjetju.',
				},
				{
					role: 'Sistemska administracija',
					type: 'Praktično usposabljanje pri delodajalcu (PUD)',
					company: 'Osnovna šola Franceta Bevka Tolmin',
					date: 'Feb 2025 - Mar 2025',
					location: 'Tolmin, Slovenija · Na lokaciji',
					description:
						'Zagotavljal sem IT-podporo in pomagal pri sistemski administraciji ter posodobil staro aplikacijo Java za sodobne naprave Android.',
				},
			],
		},
		contact: {
			title: 'Kontakt | Domen Koder',
			description:
				'Stopite v stik z Domnom Koderjem glede sodelovanja, priložnosti ali zanimive ideje.',
			available: 'Odprt za priložnosti',
			heading: 'Stopi v stik',
			intro:
				'Odprt sem za sodelovanja, praktične izkušnje in priložnosti za delo na programskih projektih. Pišite mi, če se želite povezati ali razpravljati o ideji.',
			email: 'E-pošta',
			emailNote: 'Najboljše za sodelovanje in priložnosti.',
			basedIn: 'Lokacija',
			location: 'Slovenija',
			locationNote: 'Odprt za sodelovanje na daljavo ali osebno.',
			emailAction: 'Pošlji e-pošto',
		},
		skills: {
			title: 'Znanja | Domen Koder',
			description: 'Spoznajte znanja Domna Koderja kot razvijalca.',
			heading: 'Moja znanja',
			sections: {
				programming: 'Programski jeziki',
				frameworks: 'Ogrodja in knjižnice',
				tools: 'Orodja in platforme',
				languages: 'Jeziki',
			},
			levels: {
				advanced: 'Napredno',
				intermediate: 'Srednje',
				basic: 'Osnovno',
				native: 'Materni jezik',
			},
			spoken: [
				{ lang: 'Slovenščina', level: 'Materni jezik' },
				{ lang: 'Angleščina', level: 'C1' },
				{ lang: 'Nemščina', level: 'A2' },
			],
			tools: [
				'Git in GitHub',
				'Linux / WSL',
				'Docker',
				'Hyper-V',
				'Omrežja',
				'Cloudflare',
			],
		},
		portfolio: {
			title: 'Projekti | Domen Koder',
			description:
				'Oglejte si programsko opremo, spletne strani in eksperimente Domna Koderja.',
			heading: 'Projekti',
			intro: 'Izbor projektov, ki najbolje predstavljajo moje delo.',
			featured: 'Izpostavljen projekt',
			featuredDescription:
				'Preizkusna različica Prostovoljnega gasilskega društva Tolmin, namenjena predstavitvi informacij in pripravi migracije na WordPress.',
			role: 'Moja vloga',
			roleDescription:
				'Oblikoval sem strukturo spletne strani in izdelal prototip z Astrojem in Tailwind CSS.',
			caseStudy: 'Študija primera',
			stagingPrototype: 'Odpri preizkusni prototip',
			source: 'Izvorna koda',
			liveDemo: 'Odpri spletno stran',
			projectImageAlts: [
				'Posnetek prototipa spletne strani PGD Tolmin v testnem okolju',
				'Rayforge, projekt raycastinga v C++',
			],
			projectDescriptions: [
				'Projekt raycastinga v C++, ki raziskuje prvoosebno izrisovanje in osnove igralnega pogona.',
			],
			status: { live: 'V živo', inProgress: 'V delu', archived: 'Arhiviran' },
		},
		project: {
			title: 'PGD Tolmin | Domen Koder',
			description:
				'Študija primera preizkusne različice spletne strani PGD Tolmin.',
			back: 'Nazaj na projekte',
			label: 'Študija primera · Preizkusni prototip',
			imageAlt: 'Posnetek zaslona prototipa spletne strani PGD Tolmin v preizkusnem okolju',
			imageCaption:
				'Posnetek trenutnega prototipa v preizkusnem okolju; to ni končna javna spletna stran.',
			overview: 'Pregled projekta',
			contribution: 'Moj prispevek',
			completedWork: 'Opravljeno na prototipu',
			plannedNextSteps: 'Načrtovani naslednji koraki',
			approach: 'Moj pristop',
			technical: 'Tehnični poudarek',
			descriptionText:
				'Preizkusna različica Prostovoljnega gasilskega društva Tolmin, namenjena jasnejši predstavitvi javnih informacij in pripravi migracije na WordPress.',
			body: {
				overview:
					'Društvo je imelo spletno stran, ki je zdaj nedosegljiva. Preizkusni prototip pripravljam kot prvi korak pri njeni prenovi. To ni končna javna spletna stran; prototip služi preverjanju strukture vsebine in postavitve pred končno izvedbo v WordPressu.',
				contribution:
					'Prevzemam prenovo spletne strani društva. Do zdaj sem uredil strukturo vsebine in izdelal odzivni prototip z Astrojem in Tailwind CSS. Prototip je še v preizkusnem okolju; naslednji korak je končna izvedba v WordPressu.',
				completedWork: [
					'Uredil sem strukturo informacij, da je ključne podatke o društvu lažje najti.',
					'Z Astrojem in Tailwind CSS sem izdelal odzivne postavitve in komponente.',
					'Pripravil sem prototip za pregled; še ni objavljen kot uradna spletna stran društva.',
				],
				plannedNextSteps: [
					'Končno različico spletne strani izdelati v WordPressu.',
					'Pripraviti novo spletno stran za prihodnjo javno objavo.',
				],
				approach: [
					'Uredil sem vsebino in strukturo strani društva.',
					'Postavitve in komponente sem izdelal z Astrojem in Tailwind CSS.',
					'Preveril sem odzivni prikaz na različnih velikostih zaslonov.',
					'S prototipom sem preveril zasnovo pred migracijo na WordPress.',
				],
				technical:
					'Preizkusni prototip uporablja Astro in Tailwind CSS za preverjanje strukture vsebine in odzivnih postavitev. Načrtovana končna spletna stran bo izdelana v WordPressu.',
			},
			stack: 'Tehnologije',
			status: 'Stanje',
			projectType: 'Vrsta projekta',
			deployment: 'Objava',
			statusValue: 'V delu',
			projectTypeValue: 'Prototip spletne strani organizacije',
			deploymentValue: 'Preizkusno okolje',
			viewStaging: 'Odpri preizkusni prototip',
			viewSource: 'Odpri izvorno kodo',
		},
		notFound: {
			title: 'Stran ni najdena | Domen Koder',
			description: 'Te strani ni mogoče najti.',
			heading: 'Stran ni najdena',
			message: 'Stran je pobegnila. Verjetno se boji tvoje kode ;)',
			home: 'Nazaj domov',
		},
	},
} as const;

export type Locale = keyof typeof ui;
