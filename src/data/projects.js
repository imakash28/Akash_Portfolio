export const projects = [
  {
    title: 'Food Delivery Platform',
    period: null,
    bullets: [
      'An event-driven food delivery platform connecting restaurants, delivery agents, and customers, with payment-gateway integration for online orders.',
      'Apache Kafka streams real-time delivery-agent location updates to power live order tracking.',
      'RabbitMQ topic exchanges with routing keys process order events asynchronously, decoupling order handling from the services that react to it.',
      'Combines event streaming (Kafka) and reliable async messaging (RabbitMQ) in one system — the same patterns behind high-throughput, low-latency delivery and ride-hailing apps.',
    ],
    links: {
      code: 'https://github.com/imakash28',
      demo: null,
    },
    tags: ['Java', 'Spring Boot', 'Apache Kafka', 'RabbitMQ', 'Event-Driven Architecture', 'Payment Gateway'],
  },
  {
    title: 'Real-Time Location Streaming with Kafka',
    period: '2024',
    bullets: [
      'A standalone, reusable reference implementation of real-time event streaming — a producer/consumer pair (Delivery + User apps) modeling live geolocation updates with Apache Kafka.',
      'Built as a drop-in pattern for any project needing live tracking, rather than re-implementing Kafka topic/consumer-group wiring from scratch each time.',
      'Demonstrates the pattern behind high-throughput, low-latency use cases like live tracking and ride-hailing dashboards.',
    ],
    links: {
      code: 'https://github.com/imakash28/Springboot-Projects/tree/main/live%20location%20message%20using%20kafka',
      demo: null,
    },
    tags: ['Java', 'Spring Boot', 'Apache Kafka', 'Event Streaming'],
  },
  {
    title: 'RabbitMQ Producer-Consumer Messaging',
    period: '2024',
    bullets: [
      'A standalone, reusable messaging service — a RabbitMQ producer/consumer setup with topic exchanges and routing keys, ready to plug into any project needing reliable async communication between services.',
      'Supports both plain-text and JSON message flows via a Jackson2JsonMessageConverter and RabbitTemplate.',
      'Built once as a reference implementation so the queue-wiring/configuration doesn\'t need to be redone for every new project that needs decoupled task processing.',
    ],
    links: {
      code: 'https://github.com/imakash28/Springboot-Projects/tree/main/RabbitMQ%20Implementation',
      demo: null,
    },
    tags: ['Java', 'Spring Boot', 'RabbitMQ', 'Messaging'],
  },
  {
    title: 'AOP-Based Centralized Request Logging',
    period: '2024',
    bullets: [
      'A reusable observability building block — a Spring AOP aspect (@Aspect + ProceedingJoinPoint) that automatically logs method name, arguments, and response for every request, with no logging boilerplate added to business logic.',
      'Uses SLF4J and Jackson to produce structured, consistent logs.',
      'Designed to be dropped into any Spring Boot service to get centralized auditing/observability for free, instead of writing logging code per-service.',
    ],
    links: {
      code: 'https://github.com/imakash28/Springboot-Projects/tree/main/Logger%20Integration%20project',
      demo: null,
    },
    tags: ['Java', 'Spring Boot', 'AOP', 'Observability'],
  },
  {
    title: 'Employee & Customer Management REST APIs',
    period: '2024',
    bullets: [
      'A reference REST + JPA CRUD implementation (Controller → Service → Repository) for Employee and Customer domains, reusable as a starting template for any new domain that needs the same layered structure.',
      'Includes centralized exception handling (custom exceptions + a global handler) for consistent, clean API error responses instead of ad-hoc try/catch blocks.',
      'Uses DTOs and enums to keep the API contract decoupled from persistence entities.',
    ],
    links: {
      code: 'https://github.com/imakash28/Springboot-Projects/tree/main/CRUD',
      demo: null,
    },
    tags: ['Java', 'Spring Boot', 'Spring Data JPA', 'REST API'],
  },
  {
    title: 'Book Management REST API with Unit Testing',
    period: '2024',
    bullets: [
      'A reference implementation of a layered REST API (Controller → Service → Repository) for a Book domain, paired with a real unit-testing setup rather than just the CRUD code alone.',
      'Uses MockMvc and Mockito (@Mock/@InjectMocks) to mock the repository layer and verify controller behavior — asserting response status and JSON payload shape without hitting a real database.',
      'Built as a template for adding proper test coverage to any new Spring Boot REST layer, instead of shipping endpoints with no tests.',
    ],
    links: {
      code: 'https://github.com/imakash28/Springboot-Projects/tree/main/Book%20Application/junit-rest-api-test',
      demo: null,
    },
    tags: ['Java', 'Spring Boot', 'JUnit 5', 'Mockito', 'MockMvc'],
  },
];
