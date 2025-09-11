import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';
import { CreateNotebookDto } from './dto/create-notebook.dto';
import { Notebook } from './entities/notebook.entity';

describe('NotebooksController', () => {
  let controller: NotebooksController;
  let service: NotebooksService; // lo declaramos pq lo usamos
  // Luego "mockeamos" el servicio, es decir simulamos su comportamiento
  // conla función jest.fn simulamos estas funciones. 
  const mockNotebooksService = {
    findAll: jest.fn(),
    create: jest.fn(),
  };

  // A partir de acá se configura el módulo del testing;
  // y reemplazamos el servicio real con el mockeado. 
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotebooksController],
      providers: [
        {
          provide: NotebooksService,
          useValue: mockNotebooksService,
        },
      ],
    }).compile();

    controller = module.get<NotebooksController>(NotebooksController);
    service = module.get<NotebooksService>(NotebooksService);
  });

  //Este es solo para verificar que el controlador es´ta instanciado
  it('debería estar definido', () => {
    expect(controller).toBeDefined();
  });

  // A partir de acá, testeo del método findAll, tanto para caso exitoso o de error. 
  describe('findAll', () => {
    it('debería devolver notebooks del servicio', async () => {
      // Datos de prueba
      const notebooks: Notebook[] = [
        { id: 1, title: 'Notebook 1', content: 'Content 1' },
        { id: 2, title: 'Notebook 2', content: 'Content 2' },
      ];
      // Le digo al mock qué debe devolver
      mockNotebooksService.findAll.mockReturnValue(notebooks);
      // Ejecuto el método
      const result = await controller.findAll();
      // Verifico el resultado
      expect(result).toEqual(notebooks);
      expect(service.findAll).toHaveBeenCalled();
    });

    it('debería manejar errores del servicio', async () => {
      // Simulamos que el servicio tire un error
      mockNotebooksService.findAll.mockRejectedValue(new Error('Error del servicio'));
      // Verificamos que se tire una excepción
      await expect(controller.findAll()).rejects.toThrow();
    });
  });

  // Acá testeamos el método de creación de una notebook, también para exito y error
  describe('create', () => {
    it('debería crear un nuevo notebook', async () => {
      const newNotebook: CreateNotebookDto = { // Datos de entrada
        title: 'Nuevo Notebook',
        content: 'Nuevo Contenido',
      };
      // Lo que espero que devuelva
      const createdNotebook: Notebook = {
        id: 1,
        title: 'Nuevo Notebook',
        content: 'Nuevo Contenido',
      };
      // Configuro el mock
      mockNotebooksService.create.mockReturnValue(createdNotebook);
      // Ejecuto el método
      const result = await controller.create(newNotebook);
      // Verifico el resultado
      expect(result).toEqual(createdNotebook);
      expect(service.create).toHaveBeenCalledWith(newNotebook);
    });

    it('debería manejar errores del servicio', async () => { 
      const newNotebook: CreateNotebookDto = { // Datos de entrada
        title: 'Nuevo Notebook',
        content: 'Nuevo Contenido',
      };
      // Simulo que el servicio da un error
      mockNotebooksService.create.mockRejectedValue(new Error('Error del servicio'));
      // Verifico que se muestre una excepción
      await expect(controller.create(newNotebook)).rejects.toThrow();
    });
  });
});
