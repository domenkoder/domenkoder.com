export const ui = {
	en: {
		nav: {
			blog: 'Blog',
			portfolio: 'Portfolio',
			skills: 'Skills',
			about: 'About me',
			contact: 'Contact',
			switch: 'Slovenščina',
		},
		footer: 'Made with ❤️ in sLOVEnia. © 2026, Domen Koder.',
		home: {
			title: 'Domen Koder | Software Dev',
			description:
				'Domen Koder is a software engineering student available for freelance web projects, collaborations, and software engineering opportunities.',
			basedIn: 'Based in Slovenia 🇸🇮',
			greeting: "Hi, I'm Domen.",
			intro:
				'Software engineering student — building for the web, tinkering with Linux, and learning how everything works under the hood.',
			availability:
				'Currently available for freelance projects and software engineering opportunities.',
			projects: 'See my projects',
			work: 'Work with me',
			emailPrompt: 'Prefer email? Reach me directly at',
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
			now: [
				'🔨 Building and expanding my homelab',
				'📖 Going deeper into low-level programming and OS internals',
				'🌍 Improving my German (currently A2)',
			],
			interests: [
				'Operating Systems & Linux',
				'Homelabbing & Networking',
				'Low-level & Open Source',
				'Firefighting',
				'Book reading',
				'Language Learning',
			],
			experienceDescriptions: [
				'Completed through the Erasmus+ program. Developed a full-stack Laravel application for tracking tasks within the company.',
				'Provided IT support and assisted with system administration, while modernizing a legacy Java application for current Android devices.',
			],
			experienceCompanies: [
				'El Primero de la Lista S.L.',
				'Osnovna šola Franceta Bevka Tolmin',
			],
			experienceDates: ['Mar 2026 - Apr 2026', 'Feb 2025 - Mar 2025'],
			interestItems: [
				'Operating Systems & Linux',
				'Homelabbing & Networking',
				'Low-level & Open Source',
				'Firefighting',
				'Book reading',
				'Language Learning',
			],
			experienceRoles: ['Software Engineer', 'System Administrator'],
			experienceTypes: [
				'Practical training with an employer (PUD)',
				'Practical training with an employer (PUD)',
			],
			locations: [
				'Córdoba, Andalusia, Spain · On-site',
				'Tolmin, Slovenia · On-site',
			],
		},
		contact: {
			title: 'Contact | Domen Koder',
			description:
				'Get in touch with Domen Koder about projects, opportunities, or ideas.',
			available: 'Available for work',
			heading: 'Let’s work together',
			intro:
				'I’m available for freelance web projects, collaborations, and software engineering opportunities. Have an idea or need help building something? Send me an email and I’ll get back to you.',
			email: 'Email',
			emailNote: 'Best for project ideas and opportunities.',
			basedIn: 'Based in',
			location: 'Slovenia',
			locationNote: 'Available for interesting remote collaborations.',
			emailAction: 'Email me',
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
				'Explore projects by Domen Koder, a software engineering student available for freelance web development and software engineering opportunities.',
			heading: 'Projects',
			intro: 'A selection of websites, tools, and experiments.',
			featured: 'Featured project',
			featuredDescription:
				'A public-facing website for the Tolmin Volunteer Fire Department, built to make department information and resources easier to find.',
			role: 'My role',
			roleDescription:
				'Designed and built the website with Astro and Tailwind CSS.',
			caseStudy: 'Case study',
			liveSite: 'View live site',
			source: 'Source code',
			liveDemo: 'Live demo',
			projectDescriptions: [
				'A fast, responsive portfolio and blog built to showcase my work and technical interests.',
				'A public-facing website that makes the Tolmin Volunteer Fire Department’s information and resources easier to find.',
				'A C++ raycasting project exploring first-person rendering and the fundamentals of a game engine.',
				'A lightweight command-line todo application for practicing file handling and terminal interfaces in C.',
				'A responsive browser calculator built with semantic HTML, CSS, and vanilla JavaScript.',
				'A browser game with interactive controls and client-side logic built while learning web development.',
			],
			status: { live: 'Live', archived: 'Archived' },
		},
		project: {
			title: 'PGD Tolmin | Domen Koder',
			description:
				'A case study of the PGD Tolmin website built by Domen Koder.',
			back: 'Back to projects',
			label: 'Case study · Live project',
			overview: 'Project overview',
			contribution: 'My contribution',
			workedOn: 'What I worked on',
			approach: 'How I approached it',
			technical: 'Technical focus',
			descriptionText:
				'A public-facing website for the Tolmin Volunteer Fire Department, built to make department information and resources easier to find.',
			body: {
				overview:
					'The goal was to create a clear and accessible online presence for the Tolmin Volunteer Fire Department. The site presents the organization and its information in a responsive interface that works across screen sizes.',
				contribution:
					'I designed and built the website, organized the page structure, and implemented the responsive frontend. The project is deployed as a live website.',
				workedOn: [
					'Structured the site so important department information is easy to navigate.',
					'Built responsive layouts for desktop and mobile screens.',
					'Created a maintainable static site with Astro and Tailwind CSS.',
					'Deployed the finished site to Cloudflare Workers.',
				],
				approach: [
					"Organized the department's content and page structure.",
					'Built the layouts and components with Astro and Tailwind CSS.',
					'Checked the responsive presentation across screen sizes.',
					'Deployed the completed site and connected it to a live URL.',
				],
				technical:
					"The site uses Astro's static output for a lightweight deployment, with Tailwind CSS providing consistent responsive styling. Keeping the project focused and component-based makes future content updates easier to manage.",
			},
			stack: 'Stack',
			status: 'Status',
			projectType: 'Project type',
			deployment: 'Deployment',
			statusValue: 'Live',
			projectTypeValue: 'Organization website',
			deploymentValue: 'Cloudflare Workers',
			viewLive: 'View live site',
			viewSource: 'View source code',
		},
		notFound: {
			title: 'Page Not Found | Domen Koder',
			description: "Oops! The page you're looking for doesn't exist.",
			heading: 'Page not found',
			message: 'The page ran away. Probably scared of your code ;)',
			home: 'Go back home',
		},
		blog: {
			title: 'Blog | Domen Koder',
			description:
				'Explore articles by Domen Koder on programming, web development, and tech insights — a blog for curious developers.',
			noSummary: 'No summary available.',
		},
	},
	sl: {
		nav: {
			blog: 'Blog',
			portfolio: 'Projekti',
			skills: 'Znanja',
			about: 'O meni',
			contact: 'Kontakt',
		},
		footer: 'Izdelano z ❤️ v sLOVEniji. © 2026, Domen Koder.',
		home: {
			title: 'Domen Koder | Programer',
			description:
				'Domen Koder je programer, ki je na voljo za spletne projekte, sodelovanja in priložnosti na področju razvoja programske opreme.',
			basedIn: 'Iz Slovenije 🇸🇮',
			greeting: 'Živjo, sem Domen.',
			intro:
				'Dijak, ki ustvarja za splet, raziskuje Linux in se uči, kako stvari delujejo v ozadju.',
			availability:
				'Trenutno sem na voljo za samostojne projekte in priložnosti na področju razvoja programske opreme ter spletnih strani.',
			projects: 'Oglej si moje projekte',
			work: 'Stopi v stik z mano',
			emailPrompt: 'Raje pišeš po e-pošti? Piši mi na',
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
			now: [
				'🔨 Gradim in širim domači laboratorij',
				'📖 Poglobljeno raziskujem nizkonivojsko programiranje in notranjost operacijskih sistemov',
				'🌍 Izboljšujem znanje nemščine (trenutno A2)',
			],
			interests: [
				'Operacijski sistemi in Linux',
				'Domači strežniki in omrežja',
				'Nizkonivojsko programiranje in odprta koda',
				'Gasilstvo',
				'Branje knjig',
				'Učenje jezikov',
			],
			experienceDescriptions: [
				'Praksa je potekala v okviru programa Erasmus+. Razvil sem Laravelovo aplikacijo za spremljanje nalog v podjetju.',
				'Zagotavljal sem IT-podporo in pomagal pri sistemski administraciji ter posodobil staro aplikacijo Java za sodobne naprave Android.',
			],
			experienceCompanies: [
				'El Primero de la Lista S.L.',
				'Osnovna šola Franceta Bevka Tolmin',
			],
			experienceDates: ['Mar 2026 - Apr 2026', 'Feb 2025 - Mar 2025'],
			interestItems: [
				'Operacijski sistemi in Linux',
				'Domači strežniki in omrežja',
				'Nizkonivojsko programiranje in odprta koda',
				'Gasilstvo',
				'Branje knjig',
				'Učenje jezikov',
			],
			experienceRoles: ['Razvoj programske opreme', 'Sistemska administracija'],
			experienceTypes: [
				'Praktično usposabljanje pri delodajalcu (PUD)',
				'Praktično usposabljanje pri delodajalcu (PUD)',
			],
			locations: [
				'Córdoba, Andaluzija, Španija · Na lokaciji',
				'Tolmin, Slovenija · Na lokaciji',
			],
		},
		contact: {
			title: 'Kontakt | Domen Koder',
			description:
				'Stopite v stik z Domnom Koderjem glede projektov, priložnosti ali idej.',
			available: 'Na voljo za delo',
			heading: 'Sodelujmo',
			intro:
				'Na voljo sem za samostojne spletne projekte, sodelovanja in priložnosti na področju razvoja programske opreme. Imate idejo ali potrebujete pomoč pri izdelavi? Pošljite mi e-pošto se lahko kaj dogovorimo.',
			email: 'E-pošta',
			emailNote: 'Najboljše za projektne ideje in priložnosti.',
			basedIn: 'Lokacija',
			location: 'Slovenija',
			locationNote: 'Na voljo za zanimiva sodelovanja na daljavo.',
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
			description: 'Raziščite projekte Domna Koderja.',
			heading: 'Projekti',
			intro: 'Izbor spletnih strani, orodij in eksperimentov.',
			featured: 'Izpostavljen projekt',
			featuredDescription:
				'Javna spletna stran Prostovoljnega gasilskega društva Tolmin, ustvarjena za lažji dostop do informacij in virov društva.',
			role: 'Moja vloga',
			roleDescription:
				'Oblikoval in izdelal sem spletno stran z Astrojem in Tailwind CSS.',
			caseStudy: 'Študija primera',
			liveSite: 'Odpri spletno stran',
			source: 'Izvorna koda',
			liveDemo: 'Odpri spletno stran',
			projectDescriptions: [
				'Hiter in odziven portfelj ter blog za predstavitev mojega dela in tehničnih zanimanj.',
				'Javna spletna stran, ki omogoča lažji dostop do informacij in virov Prostovoljnega gasilskega društva Tolmin.',
				'Projekt raycastinga v C++, ki raziskuje prvoosebno izrisovanje in osnove igralnega pogona.',
				'Lahka ukaznovrstična aplikacija za opravila, namenjena vaji dela z datotekami in terminalskimi vmesniki v Cju.',
				'Odziven kalkulator v brskalniku, izdelan s semantičnim HTMLjem, CSSom in čistim JavaScriptom.',
				'Brskalniška igra z interaktivnimi kontrolami in logiko na strani odjemalca, izdelana pri učenju spletnega razvoja.',
			],
			status: { live: 'Aktiven', archived: 'Arhiviran' },
		},
		project: {
			title: 'PGD Tolmin | Domen Koder',
			description: 'Študija primera spletne strani PGD Tolmin.',
			back: 'Nazaj na projekte',
			label: 'Študija primera · Aktiven projekt',
			overview: 'Pregled projekta',
			contribution: 'Moj prispevek',
			workedOn: 'Kaj sem naredil',
			approach: 'Moj pristop',
			technical: 'Tehnični poudarek',
			descriptionText:
				'Javna spletna stran Prostovoljnega gasilskega društva Tolmin, ustvarjena za lažji dostop do informacij in virov društva.',
			body: {
				overview:
					'Cilj je bil ustvariti jasno in dostopno spletno prisotnost Prostovoljnega gasilskega društva Tolmin. Stran predstavlja društvo in njegove informacije v odzivnem vmesniku, ki deluje na različnih velikostih zaslonov.',
				contribution:
					'Oblikoval in izdelal sem spletno stran, uredil strukturo strani ter razvil odzivni vmesnik. Projekt je objavljen kot delujoča spletna stran.',
				workedOn: [
					'Stran sem strukturiral tako, da je pomembne informacije društva enostavno najti.',
					'Izdelal sem odzivne postavitve za namizne in mobilne zaslone.',
					'Ustvaril sem vzdržljivo statično stran z Astrojem in Tailwind CSS.',
					'Končano stran sem objavil na Cloudflare Workers.',
				],
				approach: [
					'Uredil sem vsebino in strukturo strani društva.',
					'Postavitve in komponente sem izdelal z Astrojem in Tailwind CSS.',
					'Preveril sem odzivni prikaz na različnih velikostih zaslonov.',
					'Objavil sem končano stran in jo povezal z delujočim naslovom.',
				],
				technical:
					'Stran uporablja Astrov statični izhod za hitro in lahko objavo, Tailwind CSS pa zagotavlja dosledno odzivno oblikovanje. Osredotočenost na komponente olajša prihodnje posodabljanje vsebine.',
			},
			stack: 'Tehnologije',
			status: 'Stanje',
			projectType: 'Vrsta projekta',
			deployment: 'Objava',
			statusValue: 'Aktiven',
			projectTypeValue: 'Spletna stran organizacije',
			deploymentValue: 'Cloudflare Workers',
			viewLive: 'Odpri spletno stran',
			viewSource: 'Odpri izvorno kodo',
		},
		notFound: {
			title: 'Stran ni najdena | Domen Koder',
			description: 'Te strani ni mogoče najti.',
			heading: 'Stran ni najdena',
			message: 'Stran je pobegnila. Verjetno se boji tvoje kode ;)',
			home: 'Nazaj domov',
		},
		blog: {
			title: 'Blog | Domen Koder',
			description: 'Članki o programiranju, spletnem razvoju in tehnologiji.',
			noSummary: 'Povzetek ni na voljo.',
		},
	},
} as const;

export type Locale = keyof typeof ui;
