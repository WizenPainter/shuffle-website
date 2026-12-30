import Link from "next/link";

export default function FinderSlowNetworkDrive() {
  return (
    <>
      <p>
        <strong>The short answer:</strong>{" "}Finder is slow on a network drive
        mostly because it asks the server for extra details about every file:
        view settings, tags and previews. Switch the folder to list view sorted
        by name, turn off icon previews, and use Apple&apos;s setting that
        makes Finder skip <code>.DS_Store</code>{" "}files on network shares. If
        Terminal is slow in the same folder too, the cause is the network or
        the server, and no Finder setting will fix it.
      </p>
      <p>
        This applies to a NAS, an office server or another computer you reach
        through an <code>smb://</code>{" "}address. If Finder is also slow on
        your Mac&apos;s own disk, start with{" "}
        <Link href="/blog/why-is-finder-slow">how to fix a slow Finder</Link>.
      </p>

      <h2>First, find out if it is Finder or the network</h2>
      <p>
        Open Terminal and list the slow folder, replacing the path with yours.
        Network drives are under <code>/Volumes</code>.
      </p>
      <pre>
        <code>time ls -f /Volumes/Share/Folder &gt; /dev/null</code>
      </pre>
      <p>
        The <code>real</code>{" "}line shows how long it took. Compare it with
        how long Finder needs for the same folder:
      </p>
      <ul>
        <li>
          <strong>Terminal is quick, Finder is slow:</strong>{" "}Finder&apos;s
          extra work is the problem. Use fixes 1 to 3.
        </li>
        <li>
          <strong>Both are slow:</strong>{" "}go to{" "}
          <a href="#network">when the network is the problem</a>.
        </li>
      </ul>
      <p>
        Run it twice. The second run can be faster because your Mac keeps the
        list in memory for a while.
      </p>

      <h2>Fix 1: use list view, sorted by name</h2>
      <p>
        Press <code>⌘2</code>{" "}for list view and click the Name column. Apple
        says that when a folder on a share is sorted by name, its contents
        appear immediately and the remaining details are collected afterwards.
        Sorting by date, size or kind needs those details first.
      </p>

      <h2>Fix 2: turn off previews and folder sizes</h2>
      <p>
        Press <code>⌘J</code>{" "}to open the view options for the folder. In
        icon view, turn off <strong>Show icon preview</strong>, so Finder
        doesn&apos;t have to read each picture or PDF across the network to
        draw it. In list view, turn off <strong>Calculate all sizes</strong>,
        which makes Finder go through every folder inside the one you opened.
      </p>

      <h2>Fix 3: stop Finder using .DS_Store files on shares</h2>
      <p>
        Finder keeps each folder&apos;s view settings in a hidden file called{" "}
        <code>.DS_Store</code>. Apple has a{" "}
        <a
          href="https://support.apple.com/en-us/102064"
          target="_blank"
          rel="noreferrer"
        >
          documented setting
        </a>{" "}
        that stops it from reading them on SMB shares. Paste this into Terminal:
      </p>
      <pre>
        <code>
          defaults write com.apple.desktopservices DSDontWriteNetworkStores
          -bool TRUE
        </code>
      </pre>
      <p>
        Then log out and back in. The price is that folders on shares no longer
        remember how you sorted or arranged them. To undo it, run the same
        command with <code>FALSE</code>. Results vary: some people see a clear
        difference, others none, so time it before and after.
      </p>

      <h2 id="network">When the network is the problem</h2>
      <ul>
        <li>
          <strong>Try a cable.</strong>{" "}Listing a folder means many small
          questions and answers, so a weak Wi-Fi signal hurts more here than it
          does when you copy one large file.
        </li>
        <li>
          <strong>Try another computer.</strong>{" "}If it is slow as well, look
          at the server: a sleeping disk, a backup in progress or an old system
          version.
        </li>
        <li>
          <strong>Check how you are connected.</strong>{" "}Run{" "}
          <code>smbutil statshares -a</code>{" "}in Terminal. It lists each
          mounted share with the SMB version in use. If it says SMB 1, update
          the server or its settings: that version is old and insecure.
        </li>
        <li>
          <strong>Split very large folders.</strong>{" "}Ten folders with a
          thousand files each open faster than one with ten thousand, in any
          app.
        </li>
        <li>
          <strong>Working from home through a VPN?</strong>{" "}Every question
          has to cross the internet. Copy what you need to your Mac, work on it
          there and copy it back.
        </li>
      </ul>

      <h2>Would another file manager help?</h2>
      <p>
        Sometimes, if the first test showed that Finder is the slow part.{" "}
        <Link href="/">Shuffle</Link>, our free and open source file manager,
        loads folders in the background, so a slow drive doesn&apos;t freeze
        the window, and it draws only the rows you can see. It can&apos;t make
        the network or the server faster, and it uses the same macOS connection
        to the share that Finder does.
      </p>
      <p>
        If the machine is a Linux server or a NAS with SSH turned on, SFTP is
        another way in that doesn&apos;t go through Finder at all. We compare
        the apps that support it in{" "}
        <Link href="/blog/sftp-in-a-mac-file-manager">
          SFTP in a Mac file manager
        </Link>
        .
      </p>

      <div className="callout">
        <p>
          <strong>TL;DR</strong>{" "}- time the folder in Terminal. If Terminal
          is quick and Finder is not, use list view sorted by name, turn off
          icon previews and folder sizes, and set{" "}
          <code>DSDontWriteNetworkStores</code>. If both are slow, use a cable
          and check the server.
        </p>
      </div>
    </>
  );
}
