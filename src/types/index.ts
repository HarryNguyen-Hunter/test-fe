export interface Employee {
  login: {
    uuid: string;
  };
  name: {
    first: string;
    last: string;
  };
  email: string;
  phone: string;
  picture: {
    medium: string;
    large: string;
  };
  location: {
    city: string;
    country: string;
  };
}

export interface ApiResponse {
  results: Employee[];
  info: {
    seed: string;
    results: number;
    page: number;
    version: string;
  };
}
