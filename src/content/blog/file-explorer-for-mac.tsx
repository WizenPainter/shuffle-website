import Link from "next/link";

export default function FileExplorerForMac() {
  return (
    <>
      <p>
        <strong>The short answer:</strong>{" "}the Mac&apos;s version of File
        Explorer (once called Windows Explorer) is{" "}
        <strong>Finder</strong>. It is already installed
        and always running: click the blue-and-white face at the left end of
        the Dock, or click the desktop and press <code>⌘N</code>. There is no
        Microsoft File Explorer for macOS, but most of what you miss is in
        Finder under a different name, and other apps fill the gaps.
      </p>
      <p>
        This guide goes through the differences that trip up people coming
        from Windows, how to get each one in Finder for free, and where a
        separate app helps. We make one of those apps,{" "}
        <Link href="/">Shuffle</Link>, so we keep it to the end of each
        section and say what it cannot do. Finder steps were checked against
        Apple&apos;s Mac User Guide for macOS 27 on December 23, 2026.
      </p>

      <h2>Windows to Mac: the quick translation</h2>
      <p>
        On a Mac, <code>⌘</code>{" "}(Command) does most of what Ctrl does on
        Windows, and <code>⌥</code>{" "}is Option, <code>⇧</code>{" "}is Shift.
      </p>
      <div className="table-scroll">
        <table style={{ minWidth: 0 }}>
          <thead>
            <tr>
              <th>In File Explorer</th>
              <th>In Finder</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Open a file or folder: Enter</td>
              <td>
                <code>⌘↓</code>, or double-click
              </td>
            </tr>
            <tr>
              <td>Rename: F2</td>
              <td>Return</td>
            </tr>
            <tr>
              <td>Delete: Del</td>
              <td>
                <code>⌘⌫</code>{" "}(Command-Delete)
              </td>
            </tr>
            <tr>
              <td>Cut and paste a file: Ctrl+X, Ctrl+V</td>
              <td>
                <code>⌘C</code>, then <code>⌥⌘V</code>
              </td>
            </tr>
            <tr>
              <td>Address bar: Alt+D or Ctrl+L</td>
              <td>
                <code>⇧⌘G</code>{" "}(Go to Folder)
              </td>
            </tr>
            <tr>
              <td>Up one folder: Alt+Up</td>
              <td>
                <code>⌘↑</code>
              </td>
            </tr>
            <tr>
              <td>Properties: Alt+Enter</td>
              <td>
                <code>⌘I</code>{" "}(Get Info)
              </td>
            </tr>
            <tr>
              <td>New folder: Ctrl+Shift+N</td>
              <td>
                <code>⇧⌘N</code>
              </td>
            </tr>
            <tr>
              <td>This PC</td>
              <td>Go &gt; Computer</td>
            </tr>
            <tr>
              <td>Recycle Bin</td>
              <td>Trash, in the Dock</td>
            </tr>
            <tr>
              <td>Shortcut</td>
              <td>Alias (File &gt; Make Alias)</td>
            </tr>
            <tr>
              <td>Preview pane: Alt+P</td>
              <td>
                <code>⇧⌘P</code>, or Space for Quick Look
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Set up Finder in two minutes</h2>
      <p>
        Four settings make Finder feel much closer to a Windows file
        explorer. Open a Finder window first, then:
      </p>
      <ol>
        <li>
          <strong>Show file extensions.</strong>{" "}Finder &gt; Settings &gt;
          Advanced, then turn on &quot;Show all filename extensions.&quot;
        </li>
        <li>
          <strong>Put folders first.</strong>{" "}In the same Advanced tab, under
          &quot;Keep folders on top,&quot; turn on &quot;In windows when
          sorting by name.&quot;
        </li>
        <li>
          <strong>Show where you are.</strong>{" "}View &gt; Show Path Bar puts
          the full folder path at the bottom of the window. View &gt; Show
          Status Bar adds the item count and free space.
        </li>
        <li>
          <strong>Use list view.</strong>{" "}Press <code>⌘2</code>. It is the
          closest thing to Details view, and you can click a column header to
          sort. Press <code>⌘J</code>{" "}to choose whether a folder always opens
          that way.
        </li>
      </ol>

      <h2>Cut and paste works backwards</h2>
      <p>
        This is the one that makes people think the Mac is broken. In
        Windows you decide to move a file when you cut it. In Finder you
        decide when you paste: copy with <code>⌘C</code>, go to the
        destination, and press <code>⌥⌘V</code>{" "}to move the files there
        instead of copying them. The original leaves its old folder only at
        that point.
      </p>
      <p>
        If your fingers insist on cutting, the App Store has a small utility
        called{" "}
        <a
          href="https://apps.apple.com/us/app/command-x/id6448461551?mt=12"
          target="_blank"
          rel="noreferrer"
        >
          Command X
        </a>{" "}
        that adds cut and paste to Finder ($4, macOS 26 or later). In
        Shuffle, <code>⌘X</code>{" "}and then <code>⌘V</code>{" "}moves files the way
        it does on Windows, and Finder&apos;s <code>⌥⌘V</code>{" "}works too.
      </p>

      <h2>There is no address bar, but there is Go to Folder</h2>
      <p>
        Finder has no box at the top where you type a path. Press{" "}
        <code>⇧⌘G</code>{" "}instead and type or paste one. It suggests matching
        folders as you type, and Tab accepts a suggestion. To copy a path,
        show the path bar, Control-click a folder in it and choose the option
        to copy it as a pathname.
      </p>
      <p>
        Mac paths look different too. They use forward slashes, there are no
        drive letters, and <code>~</code>{" "}means your home folder. So{" "}
        <code>C:\Users\Ana\Documents</code>{" "}becomes{" "}
        <code>/Users/ana/Documents</code>, or simply{" "}
        <code>~/Documents</code>.
      </p>
      <p>
        If you want a path you can click and edit in place, that needs
        another app. QSpace has an editable address bar. In Shuffle, click
        the empty part of the path bar, or press <code>⇧⌘G</code>, and the
        path becomes a text field.
      </p>

      <h2>Enter renames instead of opening</h2>
      <p>
        Select a file, press Return, and Finder starts renaming it. To open
        the selected item from the keyboard, press <code>⌘↓</code>. To go
        back up a level, press <code>⌘↑</code>. Together with the arrow keys
        that covers most keyboard navigation, but Finder has no setting to
        swap Return over.
      </p>
      <p>
        Renaming many files at once is built in, though: select them,
        Control-click, choose Rename, and you can replace text, add text or
        number them.
      </p>
      <p>
        Shuffle renames with Return by default, like Finder, but it has a{" "}
        <strong>Return opens items</strong>{" "}setting. F2 always renames.
      </p>

      <h2>The folder tree on the left</h2>
      <p>
        File Explorer&apos;s navigation pane shows your drives and folders as
        an expandable tree. Finder&apos;s sidebar is a flat list of
        favorites, disks and tags. You can drag any folder into Favorites,
        but you cannot expand it there.
      </p>
      <p>Finder has two partial answers:</p>
      <ul>
        <li>
          <strong>List view</strong>{" "}(<code>⌘2</code>) has a small triangle
          next to each folder that expands it in place. Option-click the
          triangle to open everything inside it as well.
        </li>
        <li>
          <strong>Column view</strong>{" "}(<code>⌘3</code>) shows each level of
          the path as its own column. You always see where a folder sits,
          which is most of what the tree is for.
        </li>
      </ul>
      <p>
        For a real tree in the sidebar, use another app. Shuffle has one,
        turned off by default: Settings &gt; General &gt; Sidebar &gt;{" "}
        <strong>Explorer folder tree</strong>. Strata Files, which is also
        free and open source, can switch its sidebar to a tree too, but it
        needs macOS 26 and an Apple Silicon Mac.
      </p>

      <h2>Two folders side by side</h2>
      <p>
        On Windows you would snap two File Explorer windows next to each
        other. Recent versions of macOS can do the same: open two Finder
        windows and press <code>Fn-Control-Shift-←</code>, or hold the
        pointer over the green button in the corner of a window and pick a
        layout. You can also drag a window to the edge of the screen.
      </p>
      <p>
        Finder has tabs as well (<code>⌘T</code>), and you can drag files
        onto another tab. What it does not have is two panes inside one
        window. If you move files between two places all day, that is the
        best reason to install something else, and we explain why in our
        piece on{" "}
        <Link href="/blog/dual-pane-file-managers">
          dual-pane file managers
        </Link>
        . In Shuffle you drag a tab to the edge of the window to split it.
      </p>

      <h2>When Finder is enough, and when it isn&apos;t</h2>
      <p>
        If you mostly open documents and tidy your Downloads folder, change
        the four settings above, learn <code>⌥⌘V</code>{" "}and{" "}
        <code>⇧⌘G</code>, and give it a week. You probably do not need
        another app.
      </p>
      <p>
        Look further if you want a folder tree, two panes, an editable path
        or faster handling of very large folders. Your options, briefly:
      </p>
      <ul>
        <li>
          <strong>Shuffle</strong>{" "}(ours) is free and open source, and runs
          on macOS 12 or later. It has all four of those. Its limits: it is a
          young app at version 0.6.1, every language except English is still in
          beta, and a single click opens folders until you turn on{" "}
          <strong>Double-click to open folders</strong>. It does not replace
          the desktop or the open and save dialogs. See{" "}
          <Link href="/vs/finder">Shuffle vs Finder</Link>.
        </li>
        <li>
          <strong>Double Commander</strong>{" "}is free, open source and runs on
          both Windows and Mac, which helps if you use both. macOS may show a
          security warning the first time you open it.
        </li>
        <li>
          <strong>QSpace</strong>{" "}looks like Finder, splits into several
          panes and has a Windows key-binding preset. It is $12.99 on the Mac
          App Store.
        </li>
        <li>
          <strong>File Pilot</strong>, if you used it on Windows, has no Mac
          version. Shuffle was{" "}
          <Link href="/vs/file-pilot">inspired by it</Link>.
        </li>
      </ul>
      <p>
        We compare eleven of them, with prices, in{" "}
        <Link href="/blog/best-finder-alternatives-macos">
          the best macOS Finder alternatives
        </Link>
        .
      </p>

      <div className="callout">
        <p>
          <strong>TL;DR</strong>{" "}- the macOS file explorer is Finder. Move
          files with <code>⌘C</code>{" "}then <code>⌥⌘V</code>, type a path with{" "}
          <code>⇧⌘G</code>, open with <code>⌘↓</code>, and turn on file
          extensions, folders on top and the path bar. For a folder tree or
          two panes in one window you need another app, such as{" "}
          <Link href="/">Shuffle</Link>, which is free, open source and made
          by us.
        </p>
      </div>
    </>
  );
}
