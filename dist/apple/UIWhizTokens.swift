// ============================================================================
// UIWhizTokens.swift — GENERATED from design-tokens.yaml (DESIGN.md v0.4)
// License: Apache-2.0 | Cross-Platform Apple HIG Token Mirror (macOS & iOS)
// DO NOT HAND-EDIT: update design-tokens.yaml and run `node tools/gen-tokens.mjs`.
// ============================================================================
#if canImport(SwiftUI)
import SwiftUI

public enum UIWhizThemeStyle: String, CaseIterable, Sendable {
    case nativeAuto
    case editorial
}

public struct UIWhizPalette: Sendable {
    public let bg: Color
    public let bgElevated: Color
    public let bgSecondary: Color
    public let text: Color
    public let textSecondary: Color
    public let textTertiary: Color
    public let accent: Color
    public let accentHover: Color
    public let onAccent: Color
    public let success: Color
    public let error: Color
}

public enum UIWhizTokens {
    // MARK: - §1 Colors (WCAG AA >= 4.5:1 verified)
    public static let nativeLight = UIWhizPalette(
        bg: Color(red: 0.9608, green: 0.9608, blue: 0.9686),
        bgElevated: Color(red: 1.0000, green: 1.0000, blue: 1.0000),
        bgSecondary: Color(red: 0.9098, green: 0.9098, blue: 0.9294),
        text: Color(red: 0.1137, green: 0.1137, blue: 0.1216),
        textSecondary: Color(red: 0.3608, green: 0.3608, blue: 0.3804),
        textTertiary: Color(red: 0.4314, green: 0.4314, blue: 0.4510),
        accent: Color(red: 0.0000, green: 0.4431, blue: 0.8902),
        accentHover: Color(red: 0.0000, green: 0.3569, blue: 0.7098),
        onAccent: Color(red: 1.0000, green: 1.0000, blue: 1.0000),
        success: Color(red: 0.0235, green: 0.4627, blue: 0.2784),
        error: Color(red: 0.7843, green: 0.1176, blue: 0.1176)
    )

    public static let nativeDark = UIWhizPalette(
        bg: Color(red: 0.0275, green: 0.0392, blue: 0.0784),
        bgElevated: Color(red: 0.0431, green: 0.0627, blue: 0.1255),
        bgSecondary: Color(red: 0.0667, green: 0.0902, blue: 0.1647),
        text: Color(red: 0.9333, green: 0.9451, blue: 0.9725),
        textSecondary: Color(red: 0.6039, green: 0.6471, blue: 0.7412),
        textTertiary: Color(red: 0.4784, green: 0.5255, blue: 0.6314),
        accent: Color(red: 0.2314, green: 0.6196, blue: 1.0000),
        accentHover: Color(red: 0.4000, green: 0.7020, blue: 1.0000),
        onAccent: Color(red: 0.0196, green: 0.0980, blue: 0.1804),
        success: Color(red: 0.2039, green: 0.8275, blue: 0.6000),
        error: Color(red: 0.9843, green: 0.4431, blue: 0.5216)
    )

    public static let editorialLight = UIWhizPalette(
        bg: Color(red: 0.9804, green: 0.9725, blue: 0.9569),
        bgElevated: Color(red: 1.0000, green: 1.0000, blue: 1.0000),
        bgSecondary: Color(red: 0.9451, green: 0.9294, blue: 0.8941),
        text: Color(red: 0.0784, green: 0.0784, blue: 0.0745),
        textSecondary: Color(red: 0.3412, green: 0.3255, blue: 0.3059),
        textTertiary: Color(red: 0.4706, green: 0.4431, blue: 0.4235),
        accent: Color(red: 0.5490, green: 0.3843, blue: 0.1216),
        accentHover: Color(red: 0.4510, green: 0.3098, blue: 0.0902),
        onAccent: Color(red: 1.0000, green: 1.0000, blue: 1.0000),
        success: Color(red: 0.0235, green: 0.4627, blue: 0.2784),
        error: Color(red: 0.7843, green: 0.1176, blue: 0.1176)
    )

    public static let editorialDark = UIWhizPalette(
        bg: Color(red: 0.0667, green: 0.0667, blue: 0.0627),
        bgElevated: Color(red: 0.0941, green: 0.0941, blue: 0.0863),
        bgSecondary: Color(red: 0.1333, green: 0.1294, blue: 0.1176),
        text: Color(red: 0.9569, green: 0.9451, blue: 0.9176),
        textSecondary: Color(red: 0.6588, green: 0.6353, blue: 0.6196),
        textTertiary: Color(red: 0.4902, green: 0.4667, blue: 0.4431),
        accent: Color(red: 0.8314, green: 0.6588, blue: 0.3255),
        accentHover: Color(red: 0.8863, green: 0.7451, blue: 0.4549),
        onAccent: Color(red: 0.0784, green: 0.0667, blue: 0.0431),
        success: Color(red: 0.2039, green: 0.8275, blue: 0.6000),
        error: Color(red: 0.9843, green: 0.4431, blue: 0.5216)
    )

    public static func palette(for scheme: ColorScheme, style: UIWhizThemeStyle = .nativeAuto) -> UIWhizPalette {
        switch (style, scheme) {
        case (.nativeAuto, .dark): return nativeDark
        case (.nativeAuto, _):     return nativeLight
        case (.editorial, .dark):  return editorialDark
        case (.editorial, _):      return editorialLight
        }
    }

    // MARK: - §3 Spacing (4pt Grid)
    public enum Spacing {
        public static let s1: CGFloat = 4
        public static let s2: CGFloat = 8
        public static let s3: CGFloat = 12
        public static let s4: CGFloat = 16
        public static let s5: CGFloat = 20
        public static let s6: CGFloat = 24
        public static let s8: CGFloat = 32
        public static let s10: CGFloat = 40
        public static let s12: CGFloat = 48
        public static let s16: CGFloat = 64
    }

    // MARK: - §4 Concentric Corner Radii
    public enum Radius {
        public static let xs: CGFloat = 8
        public static let s: CGFloat  = 12
        public static let m: CGFloat  = 16
        public static let l: CGFloat  = 22
        public static let xl: CGFloat = 28
        public static let pill: CGFloat = 999
    }

    // MARK: - §8 Apple HIG Control Heights (macOS 1pt = Web 1px; iOS touch >= 44pt)
    public enum ControlHeight {
        public static let mini: CGFloat    = 20
        public static let dense: CGFloat   = 28
        public static let regular: CGFloat = 36
        public static let tapMin: CGFloat  = 44
        public static let touchCTA: CGFloat = 48
    }

    // MARK: - §7 Motion & Spring Physics (DESIGN.md §7.1 / INTERACTIONS G-3)
    public enum Motion {
        public static let dur1: Double = 0.1
        public static let dur2: Double = 0.2
        public static let dur3: Double = 0.3
        public static let dur4: Double = 0.5
        public static let staggerStep: Double = 0.04
        public static let exitRatio: Double = 0.7
        public static let spring = Animation.interpolatingSpring(
            mass: 1,
            stiffness: 500,
            damping: 32
        )
        public static let standard = Animation.timingCurve(0.32, 0.72, 0.0, 1.0, duration: dur2)
    }
}
#endif
