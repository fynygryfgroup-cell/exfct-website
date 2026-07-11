// Shared flag bridging SplitSlider's quiet conversion and GlobalFrame.
//
// The homepage slider converts to /product via history.pushState. Next's App
// Router patches pushState, so usePathname() flips to "/product" and GlobalFrame
// would swap from its homepage bypass to the full frame — remounting SplitSlider
// and destroying the in-progress conversion. SplitSlider raises this flag before
// pushState so GlobalFrame keeps bypassing while the slider owns the converted
// surface, leaving SplitSlider mounted and its animation intact.

let converting = false

export function setSliderConverting(value: boolean): void {
  converting = value
}

export function isSliderConverting(): boolean {
  return converting
}
