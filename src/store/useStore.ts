import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Puppy {
  id: string;
  name: string;
  gender: 'Macho' | 'Hembra';
  color: string;
  dob: string;
  weightEst: string;
  status: 'Disponible' | 'Reservado' | 'Vendido';
  images: string[];
  description: string;
}

export interface Champion {
  id: string;
  name: string;
  title: string;
  color: string;
  weight: string;
  dob: string;
  sire: string;
  dam: string;
  grandsire: string;
  images: string[];
}

export interface StoreItem {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  badge?: string;
  description?: string;
}

interface AppState {
  puppies: Puppy[];
  champions: Champion[];
  storeItems: StoreItem[];
  isAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  addPuppy: (puppy: Puppy) => void;
  updatePuppy: (id: string, puppy: Partial<Puppy>) => void;
  deletePuppy: (id: string) => void;
  addChampion: (champion: Champion) => void;
  updateChampion: (id: string, champion: Partial<Champion>) => void;
  deleteChampion: (id: string) => void;
  addStoreItem: (item: StoreItem) => void;
  updateStoreItem: (id: string, item: Partial<StoreItem>) => void;
  deleteStoreItem: (id: string) => void;
}

const initialPuppies: Puppy[] = [
  {
    id: '1',
    name: 'Toby',
    gender: 'Macho',
    color: 'Acero y Fuego',
    dob: '12 Oct 2023',
    weightEst: '2.8 kg Est.',
    status: 'Disponible',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBVbeidJMbilauCuoqvYBMjWSR_DAr_3ftW2LsN055P6gb6sn_UAkuV2Q5n_3moLWTolCjYqDlWVuxSTeP0dcs6p0zMAlOfH-iBYg2e7jW7efv5LtPNIzZ0oedLDeDgfMRtOjW1WEskuk-aUi9TIp-VWRQyWuOe8IVjZ0xX7uxulvqjEdXMEkyGIlyCUT-ebjg9TAoQ1FXfT_hKNOlWU70HCMgOBMx-kXXxQ2y7KfrTf8D50z0_DlGi46uKyvWPYLk_IGJe2fimJmRa',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBRz72nBkRVeZJuVxglZ1GDnN4VlBti05BqZB-3jEyQZM4B7nmeiPgN-7PTQpEGdm1xrYjN4SzGj-_aOZLzrrDu9X0TBqEhmDiK3FQm2PjWiH8oPTJqj2ZLte79y6Km9evJwCAz3BrWFvukBsp2gxh8LfAUoQAdLM90tZIzqoXPEg4PAY16hl20DLa6uY64e6K5AdYGCUAQ-HJx2wBlXa7FwQGk79HhmspLH6GPx_ETBJmCWCriKwderkzuP4029U5ygdbPFz1Tioki',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBHg6IwLLKOI_oACWUL6LaznoHUh7NrFEEGTnZAYIecOCmOLCzNm8G7ov3sX5n62fKVRA0L5pBuCn6DIf0mG4C-OEb_nCAVF_oAZ9PArEXdLQJdRkg-XNEHgz7Ha_ffOAhz2eCZRyduCwG-VCimSBlqM1rrilo5f2-XjOVWzLEny3HOCsdJQ98_knPlDYAXGpCAj9KUJxR6v-yIBOTDsrxoUfFVZluZkVDhxhB3kTv-ftddY2WnFOucdlDapn-e-vvut1CjbP7KFpta'
    ],
    description: '"Toby es un cachorro con un temperamento excepcional. De estructura compacta y pelo sedoso, destaca por su elegancia natural y su carácter juguetón pero equilibrado. Un ejemplar ideal para quienes buscan la excelencia de la raza Yorkshire Terrier."'
  },
  {
    id: '2',
    name: 'Mila',
    gender: 'Hembra',
    color: 'Negro y Tan',
    dob: '15 Nov 2023',
    weightEst: '2.5 kg Est.',
    status: 'Reservado',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDL5lhJjs4y2AcUQIR2_nNSLWZ6AFYGMnlHTyuSF9ApgsanHtxskH3kRkpJKRehtC46vWkvSwEFaAVIjrmo5mMStlXKaLEp7XzRBmx9e2m4S2sruMRjyQPl0AowkpeZSDVqRbfw200q7ct-Y_RlqgjhOwzqNpEpQP5lCjBGdOX-kX6dO3XaEyi0jzssjmlbE1Zs1zMCUL1Xc5QUB5nOQ-fhaLhJiXvEzkEdJ3vHHH87nhNcjCCg7q0aDdf4mukycE6OUTrWYYQz4WeY'
    ],
    description: 'Mila es una cachorrita muy dulce y cariñosa, ideal para familias.'
  },
  {
    id: '3',
    name: 'Max',
    gender: 'Macho',
    color: 'Acero Oscuro',
    dob: '05 Sep 2023',
    weightEst: '3.0 kg Est.',
    status: 'Disponible',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBjQTaZbVWHyICapzRv7YgeKVUAsHBRXPcIyO-48NIcNWnpX5Uc-wthzrYWXD3tiXo3YX_j1gOk_9d3uOHbRvl46Gj8NNDyjkG2dtfi3t3LJQmDUTpDLH-Gf781fznOedgo-md_wT15L5JjEDUCSbA2R_0kDscyiqMIE5Baw4hBZp9_-HmDOFlsmD2oh21bTrLwhEEQ9O5rNGLveQI6RWasV9nRwlQVkv8gPl8trMt1JDuJCgVmxDRb8ydIAAKg9n8GIbdwyeovOiwC'
    ],
    description: 'Max es un cachorro muy activo y juguetón, con una estructura fuerte y un manto sedoso.'
  }
];

const initialChampions: Champion[] = [
  {
    id: '1',
    name: 'RiodeLuna Lion Heart',
    title: 'MultiCh. Campeón de las Américas 2024',
    color: 'Blue & Tan',
    weight: '2.8 kg',
    dob: '12 May 2021',
    sire: 'GCH. RiodeLuna Moonlight Silver',
    dam: 'CH. RiodeLuna Velvet Rose',
    grandsire: 'INT CH. Golden Royal Legacy',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCSa5yGjmq_VnMBTyq3aK3vfQZvMcxXoEFYDBvpzCuMppdp1_krnU7ItM0JxrCJ4TXbgEORD7zMXcCLFulBe2A-eK5WZe2sey8sx0u5QtOWbfPQr7WuzlzG4AeEW6J0LiL6J9RR5-J8gHXA-E8332YCL-MyBAU-OuDq81iwKyPipRTD4meUeXjDUQ7_PNV7u52yRvM5fjJXh-sA8co98L8PAiq1VCHda-r5m4KVIhSaePhyrtNOV6iy1oQYv_WKWQcuiGhmEtZRgpeH',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDfmcFeFJXVhQ21FQy2dGV_IeDvVEktmwL4-EcOQRA6crlL6XrrNcKAGjTyF8orDXxZCVvk38eswKdJ7ntnpn00Y1ZGFkrw4r2VIdV5qVyF28aZE87BH0pVqsDPnuJlKrHe84She6wdvgrTwGJV7bHEeb99sKiHA0y2OuAjwWHe8Trxs9ahLBE_AivihFdOPJNxqLka4_3_Mrdlq9xSZg55vF7XCYggEh_xGWQPhp00WJusKu8cBt8DK477XB_3eaGWLqFZey01bzH0'
    ]
  },
  {
    id: '2',
    name: 'Isabella D\'Or',
    title: 'MultiCh. Gran Campeona',
    color: 'Steel Blue & Gold',
    weight: '2.6 kg',
    dob: '03 Mar 2020',
    sire: 'CH. Royal Gold of Sun Valley',
    dam: 'GCH. Duchess Violette II',
    grandsire: 'INT CH. Diamond Star',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCuXKkGmjvyNqsSLaG5T_Pq49_bJhsjwa5ril5BN0Bm8P__uZrSvr1DwcgZureUDgnKCHAyInKy_RgJT0cMVV5rIymKvLZHYj6GtZVVStWbB8s6BrYZB100f5HxL4mCnHusSDc1RTa7M6UL3SFNEi8U8X5Udale9t3k4gma7Kq473z4dmCQ9wHKX1AvcpXJyv5wprYUSXFnY3LmE3J-WtAlPpEum37WDw_Rnpxuww1jZZK8xZvvoAgwk9o1i33egzg6BXIRFKTjj5UM'
    ]
  }
];

const initialStoreItems: StoreItem[] = [
  {
    id: '1',
    name: 'Correa de Piel Italiana',
    category: 'Paseo',
    price: 120.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0A3CNN4fjkCpyXWyDQdXbK4jMtFt-hFCKeleK5QisMva63I_VMhwQ2yPKHMSVJi4cFWFi3B1S-VHiq3ctwJlu5GFqZ32NKG5Lg5M3wDjiVx7yn0SJWWhT3iqNLp9iLseyvVLhI_-cl3M8MYtVO823LtUKkdJfyWbHSTz9b44hzh3mHAvTtITX9RhxZ67iFUrWrbWfMbDDyLGy1V2vxRriOtYx5CYtqLWVLNdGml2PqddSxadxnx0Hv7xYvdODXRL9LiWhkQvBQ1Uz',
    badge: 'Artesanal'
  },
  {
    id: '2',
    name: 'Cama de Terciopelo Azul',
    category: 'Descanso',
    price: 250.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-f6B3cTNRGm4dPOW4cmZqLrODd2dxOvy-gtMvhtg04PNy6AdW5a83IF1Fi33wd0NECx36bacrFunZqKQvZMOuwKVI2nGwrG8GRXxZFmqhDOD9fNYB7E67AjN4CrEiJUMufrjt_1K4U2tntQW3pavf0YFiyKHQMBW8bRqLQtTyYnfMi4jCXNRjZEmJ0p0yy2FeMirCPKPWh7FwQhL7hm-H8HmeWTTVeTgc9tMmfaaJdryKp5GlJsgdgXj44FEFLC7kTrHBLTtO_geY',
    badge: 'Descanso Real'
  },
  {
    id: '3',
    name: 'Shampoo Chris Christensen',
    category: 'Higiene',
    price: 45.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5jepzL-UiwWyMSAsQeDrWRcq7AQNkOkiQtkHCo6nNzgem0BP8XX6V1eA-biJ2ZhRKzwTDP6-bS27_JitpZ2w2PEHQRq-8eEIL6bVrkvTQt4WxxaKLcWPFrLN4qhqq9hZfFFtz4a9FiTULIjTZydGwbFKqbzjSkAtwXVQ8CbRn98ZXU8tsGe_auylsPHzyJIxvqjLAwBOFB7LkpaZ9yVsKTH7GorI-lB63Wcyp6bYyA-9JYZdt8NhnnodHwUUNSDkSNLIDxugfY49v',
    badge: 'Higiene'
  }
];

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      puppies: initialPuppies,
      champions: initialChampions,
      storeItems: initialStoreItems,
      isAuthenticated: false,
      login: (password: string) => {
        // In a real app, this would be a call to a server for validation
        if (password === 'admin') { // Hardcoded password for demonstration
          set({ isAuthenticated: true });
          return true;
        }
        return false;
      },
      logout: () => set({ isAuthenticated: false }),
      addPuppy: (puppy) => set((state) => ({ puppies: [...state.puppies, puppy] })),
      updatePuppy: (id, puppy) => set((state) => ({
        puppies: state.puppies.map((p) => (p.id === id ? { ...p, ...puppy } : p)),
      })),
      deletePuppy: (id) => set((state) => ({ puppies: state.puppies.filter((p) => p.id !== id) })),
      addChampion: (champion) => set((state) => ({ champions: [...state.champions, champion] })),
      updateChampion: (id, champion) => set((state) => ({
        champions: state.champions.map((c) => (c.id === id ? { ...c, ...champion } : c)),
      })),
      deleteChampion: (id) => set((state) => ({ champions: state.champions.filter((c) => c.id !== id) })),
      addStoreItem: (item) => set((state) => ({ storeItems: [...state.storeItems, item] })),
      updateStoreItem: (id, item) => set((state) => ({
        storeItems: state.storeItems.map((i) => (i.id === id ? { ...i, ...item } : i)),
      })),
      deleteStoreItem: (id) => set((state) => ({ storeItems: state.storeItems.filter((i) => i.id !== id) })),
    }),
    {
      name: 'riodeluna-storage',
    }
  )
);
