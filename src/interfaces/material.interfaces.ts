export interface Material {
  id: number;

  name: string;

  description?: string;

  category: string;

  quantity: number;

  minimumStock: number;

  unit: string;

  active: boolean;

  createdAt: string;

  updatedAt: string;
}

export interface CreateMaterialDTO {
  name: string;

  description?: string;

  category: string;

  quantity: number;

  minimumStock: number;

  unit: string;
}

export interface UpdateMaterialDTO {
  name: string;

  description?: string;

  category: string;

  quantity: number;

  minimumStock: number;

  unit: string;
}

export interface MaterialUsageItem {
  materialId: number;

  quantity: number;
}