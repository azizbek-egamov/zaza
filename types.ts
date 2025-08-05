export type Language = "uz-latn" | "uz-cyrl" | "ru"

export interface Destination {
  id: number
  name: {
    "uz-latn": string
    "uz-cyrl": string
    ru: string
  }
  country: {
    "uz-latn": string
    "uz-cyrl": string
    ru: string
  }
  price: number
  nights: number
  image: string
  gallery: string[]
  description: {
    "uz-latn": string
    "uz-cyrl": string
    ru: string
  }
  features: {
    "uz-latn": string[]
    "uz-cyrl": string[]
    ru: string[]
  }
}

export interface Review {
  id: number
  name: string
  rating: number
  text: string
  date: string
}

export interface Translations {
  "uz-latn": {
    nav: {
      home: string
      about: string
      tours: string
      reviews: string
      contacts: string
    }
    hero: {
      title: string
      subtitle: string
    }
    phone: string
    modal: {
      title: string
      name: string
      phoneLabel: string
      submit: string
      success: string
      error: string
      nameRequired: string
      phoneRequired: string
    }
    tours: {
      title: string
      subtitle: string
      viewGallery: string
      from: string
      nights: string
      person: string
      includes: string
      flight: string
      hotel: string
      insurance: string
      transfer: string
      food: string
      allInclusive: string
      hotDeal: string
      adriaticCoast: string
      paradiseVacation: string
      exoticVacation: string
      europeNoVisa: string
    }
    about: {
      title: string
      subtitle: string
      description: string
      experience: string
      clients: string
      destinations: string
      tours: string
    }
    reviews: {
      title: string
      subtitle: string
    }
    contacts: {
      title: string
      subtitle: string
      form: {
        title: string
        name: string
        phone: string
        submit: string
      }
      info: {
        phone: string
        address: string
        workTime: string
        workHours: string
      }
      address: string
    }
    footer: {
      copyright: string
      quickLinks: string
      contactUs: string
      followUs: string
      address: string
      email: string
    }
  }
  "uz-cyrl": {
    nav: {
      home: string
      about: string
      tours: string
      reviews: string
      contacts: string
    }
    hero: {
      title: string
      subtitle: string
    }
    phone: string
    modal: {
      title: string
      name: string
      phoneLabel: string
      submit: string
      success: string
      error: string
      nameRequired: string
      phoneRequired: string
    }
    tours: {
      title: string
      subtitle: string
      viewGallery: string
      from: string
      nights: string
      person: string
      includes: string
      flight: string
      hotel: string
      insurance: string
      transfer: string
      food: string
      allInclusive: string
      hotDeal: string
      adriaticCoast: string
      paradiseVacation: string
      exoticVacation: string
      europeNoVisa: string
    }
    about: {
      title: string
      subtitle: string
      description: string
      experience: string
      clients: string
      destinations: string
      tours: string
    }
    reviews: {
      title: string
      subtitle: string
    }
    contacts: {
      title: string
      subtitle: string
      form: {
        title: string
        name: string
        phone: string
        submit: string
      }
      info: {
        phone: string
        address: string
        workTime: string
        workHours: string
      }
      address: string
    }
    footer: {
      copyright: string
      quickLinks: string
      contactUs: string
      followUs: string
      address: string
      email: string
    }
  }
  ru: {
    nav: {
      home: string
      about: string
      tours: string
      reviews: string
      contacts: string
    }
    hero: {
      title: string
      subtitle: string
    }
    phone: string
    modal: {
      title: string
      name: string
      phoneLabel: string
      submit: string
      success: string
      error: string
      nameRequired: string
      phoneRequired: string
    }
    tours: {
      title: string
      subtitle: string
      viewGallery: string
      from: string
      nights: string
      person: string
      includes: string
      flight: string
      hotel: string
      insurance: string
      transfer: string
      food: string
      allInclusive: string
      hotDeal: string
      adriaticCoast: string
      paradiseVacation: string
      exoticVacation: string
      europeNoVisa: string
    }
    about: {
      title: string
      subtitle: string
      description: string
      experience: string
      clients: string
      destinations: string
      tours: string
    }
    reviews: {
      title: string
      subtitle: string
    }
    contacts: {
      title: string
      subtitle: string
    }
    form: {
      title: string
      name: string
      phone: string
      submit: string
    }
    info: {
      phone: string
      address: string
      workTime: string
      workHours: string
    }
    address: string
    footer: {
      copyright: string
      quickLinks: string
      contactUs: string
      followUs: string
      address: string
      email: string
    }
  }
}
