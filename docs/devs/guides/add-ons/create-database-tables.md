---
title: Create and alter database tables
description: Use XenForo's schema manager in a Setup class to add your own tables, and to add, change or drop columns when your add-on is installed or upgraded.
type: how-to
covers:
  - extension-point:XF:database-tables
replaces: []
verified: "2.3.15@0d08fab"
sidebar_position: 6
---

As an add-on developer, you create tables when your [add-on](../../../manual/concepts/board/add-ons.md) stores its own data, and add columns to XenForo's tables when it stores something extra about a thread, member or other existing record. Do both in your [Setup class](./write-a-setup-class.md) with the schema manager. It's a set of PHP methods that build the SQL, with XenForo's own database engine and character set, so you don't write `CREATE TABLE` queries yourself.

## Before you start

- [Write a Setup class](./write-a-setup-class.md) that uses the step runner traits. The code below goes in it, with `use XF\Db\Schema\Alter;` and `use XF\Db\Schema\Create;` at the top.
- Work on a development board. These steps change its database. If it holds data you want to keep, [back it up](../../../manual/installing/back-up-and-move/back-up.md) first.

## Steps

### Create a table

Start the name with a prefix that belongs to your add-on, such as `demo_`. This is the table for the `Demo\Example:Item` entity in [Create an entity](../data/create-an-entity.md). It's step 2, because step 1 in [Write a Setup class](./write-a-setup-class.md#add-install-steps) creates `demo_category`:

```php
public function installStep2()
{
    $this->schemaManager()->createTable('demo_item', function (Create $table)
    {
        $table->addColumn('item_id', 'int')->autoIncrement();
        $table->addColumn('category_id', 'int');
        $table->addColumn('user_id', 'int');
        $table->addColumn('username', 'varchar', 50);
        $table->addColumn('title', 'varchar', 100);
        $table->addColumn('message', 'mediumtext');
        $table->addColumn('item_state', 'enum')->values(['visible', 'moderated', 'deleted'])->setDefault('visible');
        $table->addColumn('item_date', 'int')->setDefault(0);
        $table->addKey(['category_id', 'item_date']);
        $table->addKey('item_date');
        $table->addKey('user_id');
    });
}
```

The defaults differ from plain SQL:

- Number columns are unsigned. Add `->unsigned(false)` if you store negative numbers, such as a score.
- Every column is `NOT NULL` unless you add `->nullable()`.
- `->autoIncrement()` also makes the column the primary key. For any other primary key, call `$table->addPrimaryKey()` with a column name, or an array of them.
- `varchar`, `binary` and `varbinary` need a length.

`addKey()`, `addUniqueKey()` and `addFullTextKey()` add indexes. An index's name is its columns joined with underscores. To choose another name, pass it as the second argument.

If you already have an [entity](../data/create-an-entity.md) for the table, XenForo can write the `createTable()` call for you. With [development mode](../../concepts/add-ons/development-mode.md) on, run this in the board's root directory, where `cmd.php` is:

```bash
php cmd.php xf-dev:generate-schema-entity 'Demo\Example:Item'
```

It prints the PHP code. Check the column types, and add your indexes: it includes only the primary key.

### Add a column to a XenForo table

Start the column's name with your prefix too, so it can't clash with XenForo's columns or another add-on's:

```php
public function installStep3()
{
    $this->schemaManager()->alterTable('xf_user', function (Alter $table)
    {
        $table->addColumn('demo_item_count', 'int')->setDefault(0);
    });
}
```

Always give the column a default, or make it nullable. Without either, XenForo's own queries that add rows to the table fail, because they don't know about your column. `text` and `blob` columns can't have a default, so make them nullable.

To read and save the column through XenForo, [extend the entity](../extending/extend-an-entity.md).

### Change a table in a later version

Don't edit an install step and leave it there: boards that already have your add-on never run it again. Make the change in a new upgrade step, and make the same change in the install step, for new installs. This is step 2 of version 1.1.0, because step 1 in [Write a Setup class](./write-a-setup-class.md#add-upgrade-steps) changes `demo_category`:

```php
public function upgrade1010070Step2()
{
    $this->schemaManager()->alterTable('demo_item', function (Alter $table)
    {
        $table->addColumn('view_count', 'int')->setDefault(0)->after('title');
        $table->changeColumn('title')->length(150);
        $table->addKey('view_count');
    });
}
```

`changeColumn()` keeps everything about the column that you don't set, except that giving it a number type makes it unsigned again. For an `enum` column, use `->addValues()` and `->removeValues()`. To rename a column, call `$table->renameColumn()` with the old and new names. All the changes in one `alterTable()` call run as one query.

### Remove tables and columns

:::danger
Dropping a table or column deletes everything in it. Only a backup can bring it back.
:::

Undo each install step in an uninstall step:

```php
public function uninstallStep2()
{
    $this->schemaManager()->dropTable('demo_item');
}

public function uninstallStep3()
{
    $this->schemaManager()->alterTable('xf_user', function (Alter $table)
    {
        $table->dropColumns('demo_item_count');
    });
}
```

`dropTable()`, `dropColumns()` and `dropIndexes()` skip anything that doesn't exist, so these steps are safe to run twice.

### When a table or column already exists

If a table or column with the same name and definition exists, XenForo skips it. If the definition differs, XenForo renames the old one by adding `__conflict` to its name, creates yours, and records it in the [server error log](../../../manual/running/system/logs-and-maintenance/review-server-error-log.md). For a column that exists with different `enum` values or a greater length, the step stops with an error instead. If you see this on your development board, you probably changed a step after running it. Check whether you need the data in the renamed table or column before you drop it.

## Check that it worked

[Run the steps on your development board](./write-a-setup-class.md#run-a-step-on-your-development-board), then look at the tables in your database tool.

Before a release, check that an upgraded board ends up with the same tables as a new install. You need two boards on the same database server, one of each kind, and a database user who can read both databases. On either board, with development mode on, run this in the root directory:

```bash
php cmd.php xf-dev:compare-schema <first-database> <second-database> --table-prefix=demo_
```

If they match, it prints `There are no differences between <first-database> and <second-database>.` The prefix limits the check to your own tables. Leave it out to check columns you added to XenForo's tables.

## Undo the change

To reverse an install step on your development board, run the uninstall step that matches it, as [Write a Setup class](./write-a-setup-class.md) describes. It deletes the table or column with everything in it.

## Related

- [The database](../../concepts/data/database.md)
- [Create an entity](../data/create-an-entity.md)
- [Write a Setup class](./write-a-setup-class.md)
- [Other development commands](../../reference/commands/xf-dev/other.md)
