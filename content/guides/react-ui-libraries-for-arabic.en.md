---
seoTitle: 'React UI libraries for Arabic and RTL: shadcn/ui, Base UI, MUI, Mantine, dev-dga'
description: 'A dated comparison of five React UI libraries for Arabic products: how each handles right-to-left, Hijri dates, styles, and Saudi government design rules.'
lead: 'I maintain dev-dga, one of the five libraries here. Each fact about the others comes from its own documentation, read on January 2, 2027.'
updated: '2027-01-02'
---

## Short answer {#answer}

- For a Saudi government platform, start with dev-dga. It follows the Platforms Code components, colors, and sizes.
- For your own visual identity with Tailwind, use shadcn/ui. You own the code of each component.
- For unstyled parts under your own design system, use Base UI.
- For a product that already uses Material Design, use MUI.
- For a wide set of styled components with a simple right-to-left setup, use Mantine.

## Comparison {#table}

|                             | dev-dga                | shadcn/ui                                                   | Base UI                                 | MUI                                        | Mantine                                     |
| --------------------------- | ---------------------- | ----------------------------------------------------------- | --------------------------------------- | ------------------------------------------ | ------------------------------------------- |
| How you get it              | npm                    | Code copied into your project                               | npm                                     | npm                                        | npm                                         |
| Styles included             | Yes, plain CSS         | Yes, default styles                                         | No, unstyled                            | Yes, Emotion                               | Yes, CSS files                              |
| Turn on right-to-left       | `dir` on `DgaProvider` | `rtl: true` in `components.json`, plus a direction provider | `DirectionProvider`, plus `dir` in HTML | `dir`, theme direction, and a style plugin | `DirectionProvider`, plus `dir` on the root |
| Hijri date picker           | Built in, Umm al-Qura  | Docs show steps for the Persian calendar                    | No date picker in the component list    | `AdapterMomentHijri` in MUI X              | Not mentioned on the pages that I read      |
| Saudi Platforms Code design | Yes                    | No                                                          | No                                      | No                                         | No                                          |
| React version               | 19                     | Not stated on the pages that I read                         | 17 and later                            | 17, 18, or 19                              | Not stated on the pages that I read         |

## Right-to-left in practice {#rtl}

All five can show an Arabic page. The work is in the details:

- **shadcn/ui** changes classes to logical ones when you add a component. Its docs list components that the CLI doesn't change, such as Calendar, Pagination, and Sidebar, so check those by hand.
- **Base UI** says that its provider doesn't affect HTML and CSS. Set `dir="rtl"` yourself.
- **MUI** says that components in a portal, such as Dialog, don't inherit `dir` from their parent. Pass it to them directly.
- **Mantine** supports right-to-left in all its components, after you add its provider.
- **dev-dga** writes its styles with logical properties, and its dialogs and menus render inside the provider, so they take the direction and the theme.

Test the arrow keys too. In an Arabic page, the left arrow moves to the next tab.

## Hijri dates {#hijri}

Many Saudi services need both calendars. In dev-dga, the user switches the calendar inside the picker, and the form still submits a Gregorian date. With MUI X, you choose a Hijri adapter. Its docs say that the adapter doesn't support the newer field components.

## When not to choose dev-dga {#limits}

- Your project uses React 18 or earlier.
- Your product has its own identity, far from Platforms Code.
- You need a very large community. dev-dga is a young project with one maintainer.
- Your entity requires the package that the DGA publishes.

## Use two together {#together}

You can keep shadcn/ui or another library in an app and add dev-dga for the government screens. Its classes start with `ddga-` and its CSS stays in two cascade layers. The [adoption guide](/adopt) shows the order of the layers.

## Sources {#sources}

- [shadcn/ui: RTL](https://ui.shadcn.com/docs/rtl) and [Calendar](https://ui.shadcn.com/docs/components/calendar)
- [Base UI: Direction Provider](https://base-ui.com/react/utils/direction-provider) and [About](https://base-ui.com/react/overview/about)
- [MUI: Right-to-left](https://mui.com/material-ui/customization/right-to-left/) and [calendar systems](https://mui.com/x/react-date-pickers/calendar-systems/)
- [Mantine: Right-to-left](https://mantine.dev/styles/rtl/)

If a fact is out of date, [open an issue](https://github.com/DevDhaif/dev-dga-hub/issues) and I will correct it.
