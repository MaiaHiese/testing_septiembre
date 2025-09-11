import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Notebooks (tests end-to-end)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

/* En este caso, se simulan las peticiones de cada método al endpoint y
se determina qué código se espera en cada caso (200 ok). Además, se verifica
el contenido de la respuesta */
  describe('GET /notebooks', () => {
    it('debería devolver un array de notebooks', () => {
      return request(app.getHttpServer())
        .get('/notebooks')
        .expect(200)
        .expect((res) => {
          // Verifico que la respuesta sea un array
          expect(Array.isArray(res.body)).toBe(true);
        });
    });
  });

  describe('POST /notebooks', () => {
    it('debería crear un nuevo notebook', () => {
      const newNotebook = {
        title: 'Notebook de Prueba',
        content: 'Contenido de Prueba',
      };
      return request(app.getHttpServer())
        .post('/notebooks')
        .send(newNotebook)
        .expect(201)
        .expect((res) => {
          // Verifico que la respuesta tenga los datos correctos
          expect(res.body.title).toBe('Notebook de Prueba');
          expect(res.body.content).toBe('Contenido de Prueba');
          expect(res.body.id).toBeDefined();
        });
    });

    it('debería devolver error cuando falta el título', () => {
      const invalidNotebook = {
        content: 'Contenido de Prueba',
        // title está faltando
      };
      return request(app.getHttpServer())
        .post('/notebooks')
        .send(invalidNotebook)
        .expect(400);
    });
  });
});
