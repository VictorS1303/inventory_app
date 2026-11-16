export const testUsers = [
  {
    id: '1',
    username: 'John Doe',
    phone: '23 45 67 89',
    topics: {
      phone_topic: 'Phone',
      email_topic: 'E-mail'
    },
    overview: [
      {
        topic: 'Phone',
        information: '23 45 67 89'
      },
      {
        topic: 'E-mail',
        information: 'johndoe@gmail.com'
      }
    ],
    position: 'CEO',
    image_src: '/images/john_doe.jpg',
    email: 'johndoe@gmail.com',
    slug: 'john-doe'
  },
  {
    id: '2',
    username: 'Jane Doe',
    phone: '12 34 56 78',
    topics: {
      phone_topic: 'Phone',
      email_topic: 'E-mail'
    },
    overview: [
      {
        topic: 'Phone',
        information: '12 34 56 78'
      },
      {
        topic: 'E-mail',
        information: 'janedoe@gmail.com'
      }
    ],
    position: 'COO',
    image_src: '/images/john_doe.jpg',
    email: 'janedoe@gmail.com',
    slug: 'jane-doe'
  },
]