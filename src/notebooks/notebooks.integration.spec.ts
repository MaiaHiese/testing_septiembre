import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';
import { CreateNotebookDto } from './dto/create-notebook.dto';
import { Notebook } from './entities/notebook.entity';

describe('Tests de Integración de NotebooksController', () => {
  let controller: NotebooksController;
  let service: NotebooksService;

  // Mock del repositorio
  const mockRepository = {
    find: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotebooksController],
      providers: [
        NotebooksService,
        {
          provide: getRepositoryToken(Notebook),
          useValue: mockRepository,
        },
      ],
    }).compile();

    controller = module.get<NotebooksController>(NotebooksController);
    service = module.get<NotebooksService>(NotebooksService);
  });

  describe('Integración de findAll', () => {
    it('debería trabajar junto con el servicio para obtener notebooks', async () => {
      // Datos de prueba que simula la base de datos
      const mockNotebooks: Notebook[] = [
        { id: 1, title: 'Notebook 1', content: 'Content 1' },
        { id: 2, title: 'Notebook 2', content: 'Content 2' },
      ];
      // jest.spyOn para observar el método del servicio
      const findAllSpy = jest.spyOn(service, 'findAll');
      // Se establece qué debe devolver cuando se llame
      findAllSpy.mockResolvedValue(mockNotebooks);
      // Ejecuto el método del controlador
      const result = await controller.findAll();
      // Verifico que el resultado sea correcto
      expect(result).toEqual(mockNotebooks);
      // Verificos que el servicio se haya llamado
      expect(findAllSpy).toHaveBeenCalled();
      expect(findAllSpy).toHaveBeenCalledTimes(1);
      // Reestablecemos/receteamos el mock
      findAllSpy.mockRestore();
    });
  });

  describe('Integración de create', () => {
    it('debería trabajar junto con el servicio para crear notebook', async () => {
      // Datos de entrada
      const newNotebook: CreateNotebookDto = {
        title: 'Nuevo Notebook',
        content: 'Nuevo Contenido',
      };
      // Lo que esperp que devuelva el servicio
      const createdNotebook: Notebook = {
        id: 1,
        title: 'Nuevo Notebook',
        content: 'Nuevo Contenido',
      };
      //jest.spyOn para observar el método del servicio
      const createSpy = jest.spyOn(service, 'create');
      // Qué debe devolver cuando se llame
      createSpy.mockResolvedValue(createdNotebook);
      // Ejecuto el método del controlador
      const result = await controller.create(newNotebook);
      // Verifico que el resultado sea correcto
      expect(result).toEqual(createdNotebook);
      // Verifico que el servicio se haya llamado con los datos correctos
      expect(createSpy).toHaveBeenCalledWith(newNotebook);
      expect(createSpy).toHaveBeenCalledTimes(1);
      // Reestablecemos/receteamos el mock 
      createSpy.mockRestore();
    });
  });
});
