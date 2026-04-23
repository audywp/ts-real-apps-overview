// Discreminated

/*
  kondisi ketika berhasil
  {
    status : 200,
    success : true,
    data: [{}]
  }
  kondisi gagal
  {
    status: 401,
    success : false,
    messages : "Unauthorized"
  }
*/

type TResponse = {
  status: number;
  success: boolean;
};

type TSuccessResponse<TData> = TResponse & {
  data: TData;
};

type TErrorResponse = TResponse & {
  messages: string;
};

type TApiResponse<TData> = TSuccessResponse<TData> | TErrorResponse;

// Predicated
function isSuccess<TData>(res: TApiResponse<TData>): res is TApiResponse<TData> {
  return res.success;
}

// type guard
function getData() {
  const response: TApiResponse<{ name: string; age: number }> = {
    status: 200,
    success: true,
    data: { name: 'john', age: 20 },
  };

  if (typeof response.data === 'object') {
    return response;
  }

  if (response.success) {
    return response;
  }

  if ('data' in response) {
    return response;
  }

  if (isSuccess<{ name: string; age: number }>(response)) {
    return response;
  }

  console.log('terjadi kesalahan');
}

type TPosts = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

type TPostsResponse = TPosts[];

function isPostsArray(res: TPostsResponse): res is TPostsResponse {
  return 'map' in res;
}

async function getPosts() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/postssss');
    const data: TPostsResponse = await response.json();
    console.log(data);

    if (isPostsArray(data)) {
      console.log(data, 'ini sudah typeguards');
      // proses data selanjutnya
    }
  } catch (error) {
    console.log(error);
  }
}

getPosts();

// Challenge

// buat type untuk validasi proses Register
// rules
// ada 4 input username, password, email, alamat
// dimana username dan password wajib ada, email dan alamat itu optional

// lalu ceritanya keempat input tersebut di bungkus menjadi object, buat di kirim ke BE,
// dan di be ketika berhasil akan mengembalikan response berikut

/*
berhasil
  {
    status: 201,
    messages: "created",
    success: true,
    created_at: "23 April 2026"
  }

  gagal
  {
    status: 400,
    messages: "username is required"
  }
*/

// 1. Buat type untuk input
// 2. lalu buat descriminated type nya
// 3. lalu buat predicate type
// 4. lalu buat type guardnya ada 3 untuk.
/* 
  - check usernamenya ada bukan string kosong
  - check passwordnya ada bukan string kosong
  - check kalau register berhasil 
*/

//1.
type TBodyRegister = {
  username: string;
  password: string;
  email?: string;
  alamat?: string;
};

//2.
type TSuccessRegister = {
  status: number;
  messages: string;
  success: boolean;
  created_at: Date;
};

type TErrorRegister = {
  status: number;
  messages: string;
};

type TApiRegisterResponse = TSuccessRegister | TErrorRegister;

// 3.

function isRegisterSuccess(res: TApiRegisterResponse): res is TApiRegisterResponse {
  return 'success' in res && res.success === true;
}

// 4.
// truthy
// string yang ada isiny
// angka tapi bukan 0
// true
// array dan object

// falsy
// NaN
// null
// false
// undefined
// ""
// 0

function validationUsernameOrPassword(value: string) {
  return value && typeof value === 'string';
}

function createUser(body: TBodyRegister): TApiRegisterResponse {
  if (!validationUsernameOrPassword(body.password) && !validationUsernameOrPassword(body.username)) {
    return {
      status: 400,
      messages: 'password dan username tidak valid',
    };
  }

  if (!validationUsernameOrPassword(body.password)) {
    return {
      status: 400,
      messages: 'password tidak valid',
    };
  }

  if (!validationUsernameOrPassword(body.username)) {
    return {
      status: 400,
      messages: 'username tidak valid',
    };
  }

  return {
    status: 201,
    messages: 'created',
    created_at: new Date(),
    success: true,
  };
}

const bodyInput = {
  username: '',
  password: 'ini password',
  email: 'audy@email.com',
  alamat: '',
};

console.log(createUser(bodyInput));
