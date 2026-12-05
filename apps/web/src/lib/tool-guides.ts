import type { Lang } from '../i18n';
import type { ToolSlug } from '../tools';

type Guide = {
  title: string;
  points: { title: string; text: string }[];
  related: ToolSlug;
};

export const toolGuides: Partial<Record<Lang, Partial<Record<ToolSlug, Guide>>>> = {
  en: {
    'jpg-to-png': {
      title: 'When to convert JPG to PNG',
      points: [
        {
          title: 'Keep the original dimensions',
          text: 'Add one JPG or select several at once. After conversion, download the PNGs separately or together as a ZIP. For example, a 1600 × 900 JPG stays 1600 × 900 as a PNG.',
        },
        {
          title: 'Choose the format for your next edit',
          text: 'PNG saves the decoded image without another round of JPEG compression. It cannot restore detail already lost in the JPG or remove its background. A PNG copy can take up more space than the original photo.',
        },
      ],
      related: 'compress-image',
    },
  },
  ru: {
    'pdf-to-jpg': {
      title: 'Какое разрешение выбрать для PDF → JPG',
      points: [
        {
          title: '72 DPI для просмотра на экране',
          text: 'Подходит, если нужен компактный файл и в документе нет мелкого текста. Страница A4 получится примерно 595 × 842 пикселя.',
        },
        {
          title: '150 DPI для чтения, 300 DPI для мелкого текста',
          text: 'Начните со 150 DPI. Если мелкие подписи или линии плохо читаются, попробуйте 300 DPI. Страница A4 будет примерно 2480 × 3508 пикселей. Конвертер создаёт отдельный JPG для каждой страницы. Все картинки можно скачать одним ZIP.',
        },
      ],
      related: 'pdf-to-png',
    },
    'compress-pdf': {
      title: 'Как уменьшить размер PDF и сохранить читаемость',
      points: [
        {
          title: 'Начните со среднего сжатия',
          text: 'Для скана или PDF с фотографиями выберите среднее сжатие и проверьте размер результата. Если файл всё ещё превышает лимит почты или формы, попробуйте сильное. Проверьте мелкий текст и печати перед отправкой. При необходимости выберите лёгкое сжатие.',
        },
        {
          title: 'Проверьте, нужен ли поиск по тексту',
          text: 'При сжатии страницы превращаются в изображения. В результате текст нельзя выделять, копировать или искать по нему. Сохраните исходник, если эти функции нужны. Если обработанный файл вышел тяжелее исходного, конвертер вернёт исходный PDF.',
        },
      ],
      related: 'pdf-to-jpg',
    },
  },
};
