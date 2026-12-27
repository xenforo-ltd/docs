---
title: Add a CLI command
description: Add a command to `cmd.php` by writing a Symfony Console command class in an add-on's `Cli/Command` folder.
type: how-to
covers:
  - extension-point:XF:cli-command
replaces:
  - /devs/cli-command-basics
verified: "2.3.15@0d08fab"
sidebar_position: 5
---

`cmd.php` is XenForo's command line tool, and an add-on can add commands of its own to it. As an add-on developer, add one for work that someone with access to the server starts by hand or from a script, such as a data import or a clean-up. Commands use [Symfony Console](https://symfony.com/doc/5.4/console.html), and XenForo finds them without any registration. Administrators on XenForo Cloud have no command line, so don't make a command the only way to do something they need. To give a rebuild job a command, use the shorter way in [Add a rebuild job](./add-a-rebuild-job.md).

## Before you start

- [Turn on development mode](../../get-started/turn-on-development-mode.md), and [create an add-on](../add-ons/create-an-add-on.md). The example uses the add-on ID `Demo/Example`.
- The example runs the `ItemExpiry` job from [Create a job](./create-a-job.md), and uses `ItemFinder` from [Create a finder](../data/create-a-finder.md).

## Steps

This command hides the items that are older than a number of days.

1. Generate the class. Run this in the board's root directory, where `cmd.php` is:

   ```bash
   php cmd.php xf-make:cli-command ExpireItems --addon=Demo/Example
   ```

2. Replace the contents of `Cli/Command/ExpireItems.php` in your add-on:

   ```php
   <?php

   declare(strict_types=1);

   namespace Demo\Example\Cli\Command;

   use Demo\Example\Finder\ItemFinder;
   use Demo\Example\Job\ItemExpiry;
   use Symfony\Component\Console\Command\Command;
   use Symfony\Component\Console\Input\InputArgument;
   use Symfony\Component\Console\Input\InputInterface;
   use Symfony\Component\Console\Input\InputOption;
   use Symfony\Component\Console\Output\OutputInterface;
   use Symfony\Component\Console\Style\SymfonyStyle;
   use XF\Cli\Command\AbstractCommand;
   use XF\Cli\Command\JobRunnerTrait;

   class ExpireItems extends AbstractCommand
   {
       use JobRunnerTrait;

       protected function configure(): void
       {
           $this
               ->setName('demo-example:expire-items')
               ->setDescription('Hides items older than a number of days.')
               ->addArgument(
                   'days',
                   InputArgument::REQUIRED,
                   'The age in days'
               )
               ->addOption(
                   'dry-run',
                   null,
                   InputOption::VALUE_NONE,
                   'Count the items without hiding them'
               );
       }

       protected function execute(InputInterface $input, OutputInterface $output): int
       {
           $io = new SymfonyStyle($input, $output);

           $days = (int) $input->getArgument('days');
           if ($days < 1)
           {
               $io->error('The number of days must be 1 or more.');
               return Command::INVALID;
           }

           $cutoff = \XF::$time - $days * 86400;

           $total = \XF::finder(ItemFinder::class)
               ->where('item_state', 'visible')
               ->where('item_date', '<', $cutoff)
               ->total();

           if ($input->getOption('dry-run'))
           {
               $io->note("Items to hide: $total");
               return Command::SUCCESS;
           }

           $this->setupAndRunJob(
               'demoExampleItemExpiry',
               ItemExpiry::class,
               ['cutoff' => $cutoff],
               $output
           );

           $io->success("Items hidden: $total");

           return Command::SUCCESS;
       }
   }
   ```

`configure()` defines the command:

- **`setName()`** sets what people type. Start it with your add-on's name, so that it doesn't clash with another command.
- **`addArgument()`** adds a value given by its position. **`addOption()`** adds one given by name, such as `--dry-run`. Symfony's [Console input](https://symfony.com/doc/5.4/console/input.html) page lists the modes, such as optional values and arrays.

`execute()` does the work. Return `Command::SUCCESS`, `Command::FAILURE` or, for input that isn't valid, `Command::INVALID`, so that scripts can tell what happened.

`SymfonyStyle` formats messages, tables and questions. To ask for a missing argument instead of stopping with an error, add an `interact()` method, which runs before `execute()`.

`setupAndRunJob()`, from `JobRunnerTrait`, runs a [job](./create-a-job.md) to the end and prints its status messages. A command has no time limit from XenForo, so short work doesn't need a job. In a long loop of your own, call `\XF::em()->clearEntityCache()` now and then, or every [entity](../../concepts/data/entities-finders-repositories.md) you load stays in memory.

### Rules for command classes

- The class must be in `Cli/Command` or a folder inside it, and the file name and namespace must match the class.
- XenForo creates an object of every command class each time `cmd.php` runs, even for a disabled add-on. A PHP syntax error in one of them stops every command, and so does a constructor with a required argument.
- `\XF::visitor()` is a guest. To act as a member, see [The visitor and acting as another user](../../concepts/architecture/visitor.md).

## Check that it worked

1. List the commands:

   ```bash
   php cmd.php list demo-example
   ```

   The list has `demo-example:expire-items` with its description.

2. Show its argument and options:

   ```bash
   php cmd.php demo-example:expire-items --help
   ```

3. Run it without changing anything:

   ```bash
   php cmd.php demo-example:expire-items 365 --dry-run
   ```

   The output is `[NOTE] Items to hide:` with the number of items.

If the command is listed but you see "This command belongs to an inactive add-on (Demo/Example).", enable the add-on. For a command that must also work while the add-on is disabled, make the class implement `XF\Cli\Command\AllowInactiveAddOnCommandInterface`.

## Undo the change

Delete the class file. The command disappears from the list. Items that it hid stay hidden.

## Related

- [Use the command line tools](../../../manual/installing/command-line/use-the-command-line.md): where to run commands, and as which system user
- [Add a cron entry](./add-a-cron-entry.md): do the same work on a schedule
- [Development commands](../../reference/commands/index.md): the commands XenForo has for developers
