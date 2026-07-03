// src/docs/swagger.ts
import { INestApplication } from '@nestjs/common';
import { SwaggerModule } from '@nestjs/swagger';

export function setupSwagger(app: INestApplication) {
  const swaggerDocument = {
    openapi: "3.0.0",
    info: {
      title: "REST API Task Management, Academic & Auth",
      version: "1.0.0",
      description: "Dokumentasi interaktif API Backend modular terlengkap menggunakan NestJS, TypeScript, Prisma, dan JWT Authentication.",
      contact: {
        name: "Daniel",
        email: "daniel@gmail.com"
      }
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Local Development Server"
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Masukkan Token JWT Anda. Format: Bearer <token_jwt>"
        }
      },
      schemas: {
        // Error Responses 
        BadRequestError: {
          type: "object",
          properties: {
            statusCode: { type: "integer", example: 400 },
            message: { type: "array", items: { type: "string" }, example: ["property email should not exist", "nim tidak boleh kosong"] },
            error: { type: "string", example: "Bad Request" }
          }
        },
        UnauthorizedError: {
          type: "object",
          properties: {
            statusCode: { type: "integer", example: 401 },
            message: { type: "string", example: "Email atau password salah brow! / Unauthorized" },
            error: { type: "string", example: "Unauthorized" }
          }
        },
        ForbiddenError: {
          type: "object",
          properties: {
            statusCode: { type: "integer", example: 403 },
            message: { type: "string", example: "Forbidden resource (Hanya boleh diakses ROLE tertentu)" },
            error: { type: "string", example: "Forbidden" }
          }
        },
        NotFoundError: {
          type: "object",
          properties: {
            statusCode: { type: "integer", example: 404 },
            message: { type: "string", example: "Data tidak ditemukan" },
            error: { type: "string", example: "Not Found" }
          }
        },
        ConflictError: {
          type: "object",
          properties: {
            statusCode: { type: "integer", example: 409 },
            message: { type: "string", example: "Email atau NIM sudah digunakan brow!" },
            error: { type: "string", example: "Conflict" }
          }
        },

        UserResponse: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            name: { type: "string", example: "Daniel Baru" },
            email: { type: "string", example: "danielbaru@gmail.com" },
            role: { type: "string", example: "ADMIN" }
          }
        },
        MataKuliahResponse: {
          type: "object",
          properties: {
            id: { type: "string", example: "9c7d58aa-7a4b-4b89-a481-b683d45b6147" },
            kodeMk: { type: "string", example: "MK001" },
            namaMk: { type: "string", example: "Pemrograman Web Berbasis Framework" },
            sks: { type: "integer", example: 3 }
          }
        },
        MahasiswaResponse: {
          type: "object",
          properties: {
            id: { type: "string", example: "a1b2c3d4-e5f6-7a8b-9c0d-e1f2a3b4c5d6" },
            nim: { type: "string", example: "20261001" },
            namaLengkap: { type: "string", example: "Mark Zuke Sunda" },
            email: { type: "string", example: "punyabumi@gmail.com" },
            jurusan: { type: "string", example: "Teknik Informatika" },
            role: { type: "string", example: "USER" },
            mataKuliah: {
              type: "array",
              items: { $ref: "#/components/schemas/MataKuliahResponse" }
            }
          }
        }
      }
    },
    paths: {
    
      // AUTH MODULE
      "/api/v1/auth/login": {
        post: {
          summary: "Autentikasi User (Login)",
          description: "Mengirimkan email dan password untuk mendapatkan token JWT akses aplikasi.",
          tags: ["Authentication"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["email", "password"],
                  properties: {
                    email: { type: "string", example: "danielbaru@gmail.com" },
                    password: { type: "string", example: "123456" }
                  }
                }
              }
            }
          },
          responses: {
            200: {
              description: "Login Berhasil",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      status: { type: "string", example: "success" },
                      message: { type: "string", example: "Login Berhasil" },
                      token: { type: "string", example: "eyJhbGciOiJIUzI1Ni..." },
                      data: { $ref: "#/components/schemas/UserResponse" }
                    }
                  }
                }
              }
            },
            400: { description: "Validasi Gagal (Bad Request)", content: { "application/json": { schema: { $ref: "#/components/schemas/BadRequestError" } } } },
            401: { description: "Email atau Password Salah (Unauthorized)", content: { "application/json": { schema: { $ref: "#/components/schemas/UnauthorizedError" } } } }
          }
        }
      },

      // USERS MODULE
      "/api/v1/users": {
        post: {
          summary: "Daftar User Baru (Register User/Admin)",
          description: "Membuat akun user/admin baru ke dalam tabel 'users'.",
          tags: ["Users"],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["name", "email", "password"],
                  properties: {
                    name: { type: "string", example: "Daniel Baru" },
                    email: { type: "string", example: "danielbaru@gmail.com" },
                    password: { type: "string", example: "123456" }
                  }
                }
              }
            }
          },
          responses: {
            21: {
              description: "User Berhasil Dibuat",
              content: { "application/json": { schema: { $ref: "#/components/schemas/UserResponse" } } }
            },
            400: { description: "Payload Data Tidak Valid", content: { "application/json": { schema: { $ref: "#/components/schemas/BadRequestError" } } } },
            409: { description: "Email Sudah Terdaftar", content: { "application/json": { schema: { $ref: "#/components/schemas/ConflictError" } } } }
          }
        },
        get: {
          summary: "Ambil Semua Data User",
          description: "Menampilkan seluruh user yang terdaftar di dalam sistem.",
          tags: ["Users"],
          responses: {
            200: {
              description: "Sukses mendapatkan seluruh data user",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: { $ref: "#/components/schemas/UserResponse" }
                  }
                }
              }
            }
          }
        }
      },

      // MAHASISWA MODULE
      "/api/v1/mahasiswa": {
        get: {
          summary: "Ambil Semua Data Mahasiswa",
          description: "Menampilkan semua data mahasiswa yang aktif terdaftar beserta relasi matakuliahnya.",
          tags: ["Mahasiswa"],
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: "Sukses mengambil data mahasiswa",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: { $ref: "#/components/schemas/MahasiswaResponse" }
                  }
                }
              }
            },
            401: { description: "Token JWT Tidak Valid / Belum Login", content: { "application/json": { schema: { $ref: "#/components/schemas/UnauthorizedError" } } } }
          }
        },
        post: {
          summary: "Tambah Mahasiswa Baru",
          description: "Menambahkan entitas mahasiswa baru beserta kaitan ID Mata Kuliah opsional. (Hanya ADMIN)",
          tags: ["Mahasiswa"],
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["nim", "namaLengkap", "email", "password", "jurusan"],
                  properties: {
                    nim: { type: "string", example: "20261001" },
                    namaLengkap: { type: "string", example: "Mark Zuke Sunda" },
                    email: { type: "string", example: "punyabumi@gmail.com" },
                    password: { type: "string", example: "123456" },
                    jurusan: { type: "string", example: "Teknik Informatika" },
                    mataKuliahIds: { type: "array", items: { type: "string" }, example: [] }
                  }
                }
              }
            }
          },
          responses: {
            201: {
              description: "Mahasiswa Berhasil Ditambahkan",
              content: { "application/json": { schema: { $ref: "#/components/schemas/MahasiswaResponse" } } }
            },
            400: { description: "Input Validasi Salah", content: { "application/json": { schema: { $ref: "#/components/schemas/BadRequestError" } } } },
            401: { description: "Token Hilang/Salah", content: { "application/json": { schema: { $ref: "#/components/schemas/UnauthorizedError" } } } },
            403: { description: "Akses Ditolak (Bukan ADMIN)", content: { "application/json": { schema: { $ref: "#/components/schemas/ForbiddenError" } } } },
            409: { description: "Email atau NIM Sudah Digunakan", content: { "application/json": { schema: { $ref: "#/components/schemas/ConflictError" } } } }
          }
        }
      },
      "/api/v1/mahasiswa/{id}": {
        get: {
          summary: "Ambil Detail Mahasiswa Berdasarkan ID",
          description: "Menampilkan data lengkap satu mahasiswa menggunakan ID UUID.",
          tags: ["Mahasiswa"],
          security: [{ bearerAuth: [] }],
          parameters: [
            { name: "id", in: "path", required: true, schema: { type: "string" }, description: "ID Mahasiswa (UUID)" }
          ],
          responses: {
            200: {
              description: "Detail Mahasiswa Ditemukan",
              content: { "application/json": { schema: { $ref: "#/components/schemas/MahasiswaResponse" } } }
            },
            401: { description: "Token Invalid", content: { "application/json": { schema: { $ref: "#/components/schemas/UnauthorizedError" } } } },
            404: { description: "ID Mahasiswa Tidak Ditemukan", content: { "application/json": { schema: { $ref: "#/components/schemas/NotFoundError" } } } }
          }
        },
        patch: {
          summary: "Update Data Mahasiswa",
          description: "Mengubah data parsial mahasiswa atau memperbarui kaitan jembatan array Mata Kuliah. (Hanya ADMIN)",
          tags: ["Mahasiswa"],
          security: [{ bearerAuth: [] }],
          parameters: [
            { name: "id", in: "path", required: true, schema: { type: "string" }, description: "ID Mahasiswa (UUID) yang akan diubah" }
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    namaLengkap: { type: "string", example: "Mark Zuke Sunda Terupdate" },
                    jurusan: { type: "string", example: "Sistem Informasi" },
                    mataKuliahIds: { type: "array", items: { type: "string" }, example: [] }
                  }
                }
              }
            }
          },
          responses: {
            200: {
              description: "Data Mahasiswa Berhasil Diperbarui",
              content: { "application/json": { schema: { $ref: "#/components/schemas/MahasiswaResponse" } } }
            },
            400: { description: "Struktur Update Gagal Validasi", content: { "application/json": { schema: { $ref: "#/components/schemas/BadRequestError" } } } },
            401: { description: "Token Invalid", content: { "application/json": { schema: { $ref: "#/components/schemas/UnauthorizedError" } } } },
            403: { description: "Bukan Hak Akses Admin", content: { "application/json": { schema: { $ref: "#/components/schemas/ForbiddenError" } } } },
            404: { description: "Target Mahasiswa Tidak Ditemukan", content: { "application/json": { schema: { $ref: "#/components/schemas/NotFoundError" } } } }
          }
        },
        delete: {
          summary: "Hapus Data Mahasiswa",
          description: "Menghapus data mahasiswa secara permanen dari database. (Hanya ADMIN)",
          tags: ["Mahasiswa"],
          security: [{ bearerAuth: [] }],
          parameters: [
            { name: "id", in: "path", required: true, schema: { type: "string" }, description: "ID Mahasiswa (UUID) yang akan dihapus" }
          ],
          responses: {
            200: {
              description: "Mahasiswa Berhasil Dihapus",
              content: { "application/json": { schema: { $ref: "#/components/schemas/MahasiswaResponse" } } }
            },
            401: { description: "Token Invalid", content: { "application/json": { schema: { $ref: "#/components/schemas/UnauthorizedError" } } } },
            403: { description: "Bukan Hak Akses Admin", content: { "application/json": { schema: { $ref: "#/components/schemas/ForbiddenError" } } } },
            404: { description: "Target Mahasiswa Tidak Ditemukan", content: { "application/json": { schema: { $ref: "#/components/schemas/NotFoundError" } } } }
          }
        }
      },

      // MATA KULIAH MODULE
      "/api/v1/matakuliah": {
        get: {
          summary: "Ambil Semua Mata Kuliah",
          description: "Menampilkan seluruh kurikulum mata kuliah terdaftar.",
          tags: ["Mata Kuliah"],
          security: [{ bearerAuth: [] }],
          responses: {
            200: {
              description: "Sukses mengambil seluruh Mata Kuliah",
              content: {
                "application/json": {
                  schema: {
                    type: "array",
                    items: { $ref: "#/components/schemas/MataKuliahResponse" }
                  }
                }
              }
            },
            401: { description: "Token Invalid", content: { "application/json": { schema: { $ref: "#/components/schemas/UnauthorizedError" } } } }
          }
        },
        post: {
          summary: "Tambah Mata Kuliah Baru",
          description: "Menyimpan data unit mata kuliah baru ke sistem. (Hanya ADMIN)",
          tags: ["Mata Kuliah"],
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["kodeMk", "namaMk", "sks"],
                  properties: {
                    kodeMk: { type: "string", example: "MK002" },
                    namaMk: { type: "string", example: "Basis Data Lanjut" },
                    sks: { type: "integer", example: 4 }
                  }
                }
              }
            }
          },
          responses: {
            201: {
              description: "Mata Kuliah Berhasil Dibuat",
              content: { "application/json": { schema: { $ref: "#/components/schemas/MataKuliahResponse" } } }
            },
            400: { description: "Validasi SKS Minimal / String Salah", content: { "application/json": { schema: { $ref: "#/components/schemas/BadRequestError" } } } },
            401: { description: "Token Invalid", content: { "application/json": { schema: { $ref: "#/components/schemas/UnauthorizedError" } } } },
            403: { description: "Bukan Hak Akses Admin", content: { "application/json": { schema: { $ref: "#/components/schemas/ForbiddenError" } } } },
            409: { description: "Kode MK Sudah Digunakan", content: { "application/json": { schema: { $ref: "#/components/schemas/ConflictError" } } } }
          }
        }
      },
      "/api/v1/matakuliah/{id}": {
        put: {
          summary: "Update Mata Kuliah",
          description: "Mengubah data unit mata kuliah secara keseluruhan berdasarkan ID. (Hanya ADMIN)",
          tags: ["Mata Kuliah"],
          security: [{ bearerAuth: [] }],
          parameters: [
            { name: "id", in: "path", required: true, schema: { type: "string" }, description: "ID Mata Kuliah (UUID)" }
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["kodeMk", "namaMk", "sks"],
                  properties: {
                    kodeMk: { type: "string", example: "MK002-REV" },
                    namaMk: { type: "string", example: "Sistem Operasi Lanjutan" },
                    sks: { type: "integer", example: 3 }
                  }
                }
              }
            }
          },
          responses: {
            200: {
              description: "Mata Kuliah Berhasil Diperbarui",
              content: { "application/json": { schema: { $ref: "#/components/schemas/MataKuliahResponse" } } }
            },
            400: { description: "Payload Data Tidak Valid", content: { "application/json": { schema: { $ref: "#/components/schemas/BadRequestError" } } } },
            401: { description: "Token Invalid", content: { "application/json": { schema: { $ref: "#/components/schemas/UnauthorizedError" } } } },
            403: { description: "Bukan Hak Akses Admin", content: { "application/json": { schema: { $ref: "#/components/schemas/ForbiddenError" } } } },
            404: { description: "ID Mata Kuliah Tidak Ditemukan", content: { "application/json": { schema: { $ref: "#/components/schemas/NotFoundError" } } } }
          }
        },
        delete: {
          summary: "Hapus Mata Kuliah",
          description: "Menghapus unit mata kuliah dari database. (Hanya ADMIN)",
          tags: ["Mata Kuliah"],
          security: [{ bearerAuth: [] }],
          parameters: [
            { name: "id", in: "path", required: true, schema: { type: "string" }, description: "ID Mata Kuliah (UUID) yang akan dihapus" }
          ],
          responses: {
            200: {
              description: "Mata Kuliah Berhasil Dihapus",
              content: { "application/json": { schema: { $ref: "#/components/schemas/MataKuliahResponse" } } }
            },
            401: { description: "Token Invalid", content: { "application/json": { schema: { $ref: "#/components/schemas/UnauthorizedError" } } } },
            403: { description: "Bukan Hak Akses Admin", content: { "application/json": { schema: { $ref: "#/components/schemas/ForbiddenError" } } } },
            404: { description: "ID Mata Kuliah Tidak Ditemukan", content: { "application/json": { schema: { $ref: "#/components/schemas/NotFoundError" } } } }
          }
        }
      }
    }
  };

  SwaggerModule.setup('api-docs', app, swaggerDocument as any);
}