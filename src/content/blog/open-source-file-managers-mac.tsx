import Link from "next/link";

export default function OpenSourceFileManagersMac() {
  return (
    <>
      <p>
        <strong>The short answer:</strong>{" "}the open source file managers for
        Mac that are maintained and made for the Mac are{" "}
        <Link href="/">Shuffle</Link>{" "}(MIT, macOS 12 or later), Strata Files
        (MIT, macOS 26 on Apple Silicon) and the newer NotFinder (MIT, macOS 12
        or later). Double Commander, muCommander and fman also run on Windows
        and Linux. Nimble Commander, long the usual recommendation, stopped
        being maintained in November 2026.
      </p>
      <p>
        We make Shuffle, so read this as a list from someone with an interest
        in it. Licenses, versions and dates come from each project&apos;s own
        repository or site, checked on December 29, 2026. We have not tested
        the apps against each other.
      </p>

      <h2>Open source file managers for Mac, compared</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>App</th>
              <th>License</th>
              <th>Latest release</th>
              <th>Runs on</th>
              <th>Good to know</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>Shuffle</strong>{" "}(ours)
              </td>
              <td>MIT</td>
              <td>0.6.1, Dec 29, 2026</td>
              <td>macOS 12+</td>
              <td>Rust, drawn on the GPU; SFTP, undo</td>
            </tr>
            <tr>
              <td>
                <a
                  href="https://github.com/cristipufu/strata-files"
                  target="_blank"
                  rel="noreferrer"
                >
                  Strata Files
                </a>
              </td>
              <td>MIT</td>
              <td>0.9.2, Dec 25, 2026</td>
              <td>macOS 26+, Apple Silicon</td>
              <td>Swift; search, disk map, folder sync, S3</td>
            </tr>
            <tr>
              <td>
                <a
                  href="https://github.com/PendelinP/NotFinder"
                  target="_blank"
                  rel="noreferrer"
                >
                  NotFinder
                </a>
              </td>
              <td>MIT</td>
              <td>0.1.32, Dec 29, 2026</td>
              <td>macOS 12+</td>
              <td>For Windows switchers; started from Shuffle</td>
            </tr>
            <tr>
              <td>
                <a
                  href="https://github.com/doublecmd/doublecmd"
                  target="_blank"
                  rel="noreferrer"
                >
                  Double Commander
                </a>
              </td>
              <td>GPL-2.0</td>
              <td>1.2.13, Dec 26, 2026</td>
              <td>macOS, Windows, Linux</td>
              <td>Closest to Total Commander</td>
            </tr>
            <tr>
              <td>
                <a
                  href="https://www.mucommander.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  muCommander
                </a>
              </td>
              <td>GPL</td>
              <td>1.6.2, May 14, 2026</td>
              <td>macOS, Windows, Linux</td>
              <td>Java; FTP, SFTP, SMB, S3</td>
            </tr>
            <tr>
              <td>
                <a
                  href="https://github.com/mherrmann/fman"
                  target="_blank"
                  rel="noreferrer"
                >
                  fman
                </a>
              </td>
              <td>MIT</td>
              <td>1.7.6, Sep 20, 2026</td>
              <td>macOS (Apple Silicon build), Windows, Linux</td>
              <td>Was paid software; Python plug-ins</td>
            </tr>
            <tr>
              <td>
                <a
                  href="https://github.com/mikekazakov/nimble-commander"
                  target="_blank"
                  rel="noreferrer"
                >
                  Nimble Commander
                </a>
              </td>
              <td>GPL-3.0</td>
              <td>1.9.0, Nov 1, 2026</td>
              <td>macOS 12+</td>
              <td>No longer maintained</td>
            </tr>
            <tr>
              <td>
                <a
                  href="https://github.com/sxyazi/yazi"
                  target="_blank"
                  rel="noreferrer"
                >
                  Yazi
                </a>
              </td>
              <td>MIT</td>
              <td>26.9.1, Sep 1, 2026</td>
              <td>Any terminal</td>
              <td>Runs inside Terminal, no windows</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Which one fits you</h2>
      <ul>
        <li>
          <strong>An older or Intel Mac:</strong>{" "}Shuffle or NotFinder. Both
          are universal apps for macOS 12 and later, signed and notarized by
          Apple.
        </li>
        <li>
          <strong>A new Mac, and you want S3, folder sync or a disk map:</strong>{" "}
          Strata Files. Shuffle has none of the three.
        </li>
        <li>
          <strong>You just left Windows:</strong>{" "}NotFinder has a Windows
          Explorer shortcut preset. It started from Shuffle and keeps much of
          its feature set, and its author has contributed to Shuffle too. Our{" "}
          <Link href="/blog/file-explorer-for-mac">
            guide for Windows switchers
          </Link>{" "}
          shows how far Finder alone gets you.
        </li>
        <li>
          <strong>You know Total Commander:</strong>{" "}Double Commander, but
          read the note about its security warning below.
        </li>
        <li>
          <strong>You live in Terminal:</strong>{" "}Yazi, or Midnight Commander
          for the classic two panels. Both install with Homebrew.
        </li>
        <li>
          <strong>You use Nimble Commander today:</strong>{" "}it still works.{" "}
          <Link href="/vs/nimble-commander">
            Here is what to weigh before you switch
          </Link>
          .
        </li>
        <li>
          <strong>You want something settled:</strong>{" "}Double Commander.
          Shuffle, Strata Files and NotFinder all date from 2026 and have not
          reached version 1.0.
        </li>
      </ul>

      <h2>Is there a Total Commander for Mac?</h2>
      <p>
        No. Total Commander has no macOS version. Double Commander is the
        closest open source equivalent: it is inspired by Total Commander, uses
        F-keys for copy and move, opens archives like folders, connects over
        FTP and SFTP, and supports Total Commander&apos;s WCX, WDX, WFX and WLX
        plug-ins. Shuffle also has two panes, but follows Finder&apos;s
        shortcuts.
      </p>
      <p>
        One thing to know first:{" "}
        <a
          href="https://formulae.brew.sh/cask/double-commander"
          target="_blank"
          rel="noreferrer"
        >
          Homebrew disabled its Double Commander package
        </a>{" "}
        on September 1, 2026, because the app fails Gatekeeper, macOS&apos;s
        check that an app is signed and notarized by a known developer. That
        does not make it malware, but macOS won&apos;t open it without an extra
        step. Download it only from the project&apos;s own site or GitHub page.
      </p>

      <h2>Free does not mean open source</h2>
      <p>
        Three apps often turn up on lists like this one and don&apos;t belong
        there. <Link href="/vs/marta">Marta</Link>{" "}is free, but its source
        code is not published.{" "}
        <Link href="/vs/commander-one">Commander One</Link>{" "}has a free
        version of a closed, commercial app. Cmdr lets you read its code, but
        its license limits free use to personal use. All three may still suit
        you; they just give you fewer rights than an open source license does.
      </p>
      <p>
        fman went the other way. It was sold for years, and in 2026 its
        developer published the code under the MIT license. Its website still
        has a page selling licenses for €39, so don&apos;t be surprised to see
        both.
      </p>

      <h2>What to check before you trust a file manager</h2>
      <p>
        A file manager can read, move and delete everything you own, so it
        deserves more care than most apps. Public code helps, but only if
        somebody looks at it. Four quick checks:
      </p>
      <ol>
        <li>
          <strong>Is there a license file in the repository?</strong>{" "}Public
          code with no license is not open source.
        </li>
        <li>
          <strong>When was the last release?</strong>{" "}macOS changes every
          year, and an app nobody maintains will break sooner or later.
        </li>
        <li>
          <strong>Is it signed and notarized?</strong>{" "}If macOS says it
          can&apos;t check the app, it isn&apos;t.
        </li>
        <li>
          <strong>Does the project publish its security problems?</strong>{" "}
          Shuffle has had several, all fixed and listed in its{" "}
          <a
            href="https://github.com/WizenPainter/shuffle/security/advisories"
            target="_blank"
            rel="noreferrer"
          >
            security advisories
          </a>
          . Use version 0.6.1 or later.
        </li>
      </ol>
      <p>
        For paid apps as well, see our{" "}
        <Link href="/blog/best-finder-alternatives-macos">
          comparison of eleven Finder alternatives
        </Link>
        .
      </p>

      <div className="callout">
        <p>
          <strong>TL;DR</strong>{" "}- maintained, open source and made for the
          Mac: <Link href="/">Shuffle</Link>{" "}(ours), Strata Files if you have
          macOS 26 and Apple Silicon, or the newer NotFinder. For Windows and
          Linux too: Double Commander, muCommander or fman. In a terminal: Yazi.
          Marta and Commander One are free but not open source.
        </p>
      </div>
    </>
  );
}
