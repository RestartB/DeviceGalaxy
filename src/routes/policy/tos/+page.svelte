<script lang="ts">
  import { resolve } from '$app/paths';
</script>

<svelte:head>
  <title>DeviceGalaxy - Terms of Use</title>
</svelte:head>

<div class="flex w-full items-center justify-center">
  <div class="flex max-w-5xl flex-col gap-5">
    <div>
      <h1 class="text-4xl font-bold">Terms of Use</h1>
      <h2 class="text-xl font-semibold">Updated: 01/05/2026</h2>
    </div>

    <p>
      This document contains the terms of service that you agree to when using DeviceGalaxy. This
      document is an agreement between you (the user) and DeviceGalaxy (Restart). <strong>
        Please note that this Terms of Use policy only applies to the official main DeviceGalaxy
        instance. When using other DeviceGalaxy instances, please refer to their own policies.
      </strong>
    </p>

    <div class="flex flex-col gap-2.5" id="terms">
      <h2 class="text-xl font-semibold">Terms of Use</h2>
      <p>You must abide by the following guidelines when using DeviceGalaxy:</p>
      <ul class="list-inside list-disc">
        <li>You must not host NSFW content on DeviceGalaxy.</li>
        <li>
          You must not host illegal content on DeviceGalaxy. Abide by laws inside your country of
          residence, the countries that you are sharing with, the EU and the United Kingdom.
        </li>

        <li>You must not host content that violates the rights of others.</li>

        <li>You must not host content that is hateful, abusive, or harassing.</li>

        <li>You must not use DeviceGalaxy to scam or send spam to others.</li>

        <li>You must not attempt to overload or attack DeviceGalaxy.</li>

        <li>
          You should not attempt to interact with DeviceGalaxy API endpoints directly. DeviceGalaxy
          API endpoints are designed for internal usage only.
        </li>
      </ul>

      <p>
        If any of these rules are violated, <span class="font-bold">
          your access to DeviceGalaxy may be terminated.
        </span>
        Please see the <a href="#service-termination">service termination section</a> below for more info.
        Please note that I may also take action that is deemed necessary to protect DeviceGalaxy, its
        users and other people, even if it is not explicitly mentioned as a rule above.
      </p>
    </div>

    <div class="flex flex-col gap-2.5" id="licence">
      <h2 class="text-xl font-semibold">Licence</h2>

      <p>By using DeviceGalaxy, you also agree to the GNU Affero General Public License.</p>

      <p>
        This program is free software: you can redistribute it and/or modify it under the terms of
        the GNU Affero General Public License as published by the Free Software Foundation, either
        version 3 of the License, or (at your option) any later version.
      </p>
      <p>
        This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY;
        without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
      </p>

      <p>
        For more information, please see the <a
          href="https://github.com/RestartB/DeviceGalaxy/blob/master/LICENSE"
          target="_blank"
        >
          licence file
        </a> on the GitHub repository for more information.
      </p>
    </div>

    <div class="flex flex-col gap-2.5" id="age">
      <h2 class="text-xl font-semibold">Minimum Age</h2>
      <p>
        By using DeviceGalaxy, you confirm that you are at least 13 years old (or the age of
        majority in your jurisdiction). I do not knowingly collect personal information from users
        under this age. If I discover that you are below the required age, your account and all
        associated information will be deleted from DeviceGalaxy systems without exception.
      </p>
    </div>

    <div class="flex flex-col gap-2.5" id="updates">
      <h2 class="text-xl font-semibold">Updates</h2>
      <p>
        I am developing DeviceGalaxy constantly to add new features and remove bugs all the time.
        Because of this, new features may be added and some features may be removed. By using
        DeviceGalaxy, you acknowledge this fact and that I am not responsible for any lost data or
        features.
      </p>
    </div>

    <div class="flex flex-col gap-2.5" id="outages">
      <h2 class="text-xl font-semibold">Outages</h2>
      <p>
        DeviceGalaxy may experience temporary outages in service, whether this is due to
        maintenance, feature rollouts or other issues. By using DeviceGalaxy, you acknowledge this
        fact and that I am not responsible for any outages.
      </p>
    </div>

    <div class="flex flex-col gap-2.5" id="service-termination">
      <h2 class="text-xl font-semibold">Service Termination</h2>
      <p>
        By using DeviceGalaxy, you agree that I have the right to terminate your service at any
        time, with or without notice, for any reason. When this happens, your account and data may
        be deleted without warning, and your access to the website may be blocked. By agreeing to
        this policy, you accept that I have the right to delete your account and data at any time,
        with or without notice, for any reason.
      </p>
    </div>

    <div class="flex flex-col gap-2.5" id="policy-updates">
      <h2 class="text-xl font-semibold">Policy Updates</h2>
      <p>
        I may make changes to this policy over time. If a major change is made to the Terms of Use
        policy, I will make an announcement over public channels.
      </p>
    </div>

    <div class="flex flex-col gap-2.5" id="contact">
      <h2 class="text-xl font-semibold">Contact Us</h2>
      <p>
        If you wish to contact me, please join the
        <a href={resolve('server')} target="_blank">support Discord server</a>, then create a
        ticket. I will attempt to get back to you ASAP regarding your concern.
      </p>
    </div>
  </div>
</div>

<style>
  a {
    text-decoration: underline;
  }
</style>
