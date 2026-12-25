"use client";

import { useEffect, useState } from "react";

const MUID = "waseemali@mulearn";
const PROFILE_URL = `https://app.mulearn.org/profile/${MUID}`;
const API_URL = `https://mulearn.org/api/v1/dashboard/profile/user-profile/${MUID}/`;

interface MuLearnProfile {
  full_name: string;
  muid: string;
  college_code: string | null;
  karma: number;
  rank: number;
  level: string;
  profile_pic: string | null;
}

const FALLBACK_PROFILE: MuLearnProfile = {
  full_name: "Waseem Ali",
  muid: MUID,
  college_code: "SIAS",
  karma: 485,
  rank: 9286,
  level: "lvl3",
  profile_pic:
    "https://mulearn.org/muback-media/user/profile/fd6107e6-7552-4c5a-95be-561a5f73d350.png",
};

export default function MuLearnCard() {
  const [profile, setProfile] = useState<MuLearnProfile>(FALLBACK_PROFILE);

  useEffect(() => {
    let active = true;
    fetch(API_URL)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && !data.hasError && data.response) {
          setProfile(data.response);
        }
      })
      .catch(() => {
        // Keep fallback profile if offline or blocked
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          {profile.profile_pic && (
            <img
              src={profile.profile_pic}
              alt={`${profile.full_name} MuLearn avatar`}
              className="h-14 w-14 rounded-full border border-sky-500/40 object-cover"
            />
          )}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-semibold text-white">
                {profile.full_name}
              </h3>
              {profile.college_code && (
                <span className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-0.5 text-xs font-medium text-slate-300">
                  {profile.college_code}
                </span>
              )}
            </div>
            <p className="text-sm text-sky-300">{profile.muid}</p>
          </div>
        </div>

        <a
          href={PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
        >
          View MuLearn Profile ↗
        </a>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
          <p className="text-xs text-slate-400">Karma</p>
          <p className="mt-1 text-xl font-bold text-white">{profile.karma}</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
          <p className="text-xs text-slate-400">Level</p>
          <p className="mt-1 text-xl font-bold text-sky-400 uppercase">
            {profile.level}
          </p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
          <p className="text-xs text-slate-400">Rank</p>
          <p className="mt-1 text-xl font-bold text-white">#{profile.rank}</p>
        </div>
      </div>
    </div>
  );
}
