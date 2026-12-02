// Details used in more than one place.
export const site = {
  name: 'Teebert Industries',
  emailUser: 'contact',
  emailDomain: 'teebert.co',
};

export const capabilities = [
  {
    code: 'SYS',
    title: 'Systems Engineering',
    icon: 'nodes',
    text: 'The discipline that ties it all together: deciding what a system needs to do, how its parts fit, and how we will know it works.',
    tags: ['Requirements', 'Integration', 'Verification', 'Validation'],
    featured: true,
  },
  {
    code: 'ELX',
    title: 'Electronics',
    icon: 'chip',
    text: 'Embedded hardware and microcontrollers, from breadboard experiments to sourcing circuit boards and circuit assembly.',
    tags: ['Microcontrollers', 'PCB design', 'Soldering'],
  },
  {
    code: 'FAB',
    title: 'Fabrication',
    icon: 'cube',
    text: 'Custom parts and prototypes, designed in CAD and made real with the right technique for the job.',
    tags: ['CAD', '3D printing', 'Prototyping'],
  },
  {
    code: 'SWR',
    title: 'Software & Robotics',
    icon: 'code',
    text: 'Code for embedded devices, web applications, and things that move.',
    tags: ['Python', 'C++', 'Open source'],
  },
  {
    code: 'AUT',
    title: 'Home Automation',
    icon: 'house',
    text: 'Sensing, control, and automation that connect physical spaces to software.',
    tags: ['Home Assistant', 'ESPHome', 'Sensors'],
  },
];
