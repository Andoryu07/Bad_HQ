package io.github.andoryu07.badhq.widget;

/** Streak and milestone maths for the widgets. Mirrors progress() in src/stats.js. */
public final class WidgetMath {

    public static final long MINUTE = 60_000L;
    public static final long HOUR = 60 * MINUTE;
    public static final long DAY = 24 * HOUR;

    /** Longest time a widget goes without redrawing its progress bar. */
    static final long MAX_REFRESH = 15 * MINUTE;

    private WidgetMath() {}

    public static long elapsed(long start, long now) {
        return Math.max(0, now - start);
    }

    public static long days(long elapsed) {
        return elapsed / DAY;
    }

    /** How many milestones have been reached; also the index of the next one. */
    public static int level(long elapsed, long[] milestones) {
        int level = 0;
        while (level < milestones.length && elapsed >= milestones[level]) level++;
        return level;
    }

    /** Progress from the previous milestone to the next, 0..1 (1 when all are cleared). */
    public static float progress(long elapsed, long[] milestones) {
        int level = level(elapsed, milestones);
        if (level >= milestones.length) return 1f;
        long from = level > 0 ? milestones[level - 1] : 0;
        return (float) (elapsed - from) / (milestones[level] - from);
    }

    /** When this habit's widget next has to be redrawn: new day, new milestone, or a bar nudge. */
    public static long nextRefresh(long start, long now, long[] milestones) {
        long elapsed = elapsed(start, now);
        long wait = Math.min(MAX_REFRESH, DAY - elapsed % DAY);
        int level = level(elapsed, milestones);
        if (level < milestones.length) wait = Math.min(wait, milestones[level] - elapsed);
        return now + Math.max(wait, 1000);
    }
}
